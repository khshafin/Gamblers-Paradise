<?php
declare(strict_types=1);
error_reporting(E_ALL);
ini_set('display_errors', '0');

require_once __DIR__ . '/db-secure.php';
require_once __DIR__ . '/input-validator.php';

header("Content-Type: application/json; charset=utf-8");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// ---------- Helpers ----------
function json_out(array $payload, int $status=200){ http_response_code($status); echo json_encode($payload); exit; }

function empty_game(int $stack): array {
  return [
    'stage' => 'predeal',
    'deck' => [],
    'board' => [null,null,null,null,null],
    'player' => ['stack'=>$stack,'bet'=>0,'cards'=>[null,null]],
    'cpu' => ['stack'=>1000,'bet'=>0,'cards'=>[null,null]],
    'buttons' => [],
    'pot' => 0,
    'to_call' => 0,
    'min_raise' => 20,
    'history' => [],
    'last_winner' => null,
  ];
}

// ---------- Deck + evaluate (abbreviated for space) ----------
function new_deck(): array {
  $ranks = ['2','3','4','5','6','7','8','9','T','J','Q','K','A'];
  $suits = ['h','d','c','s']; $d=[];
  foreach ($suits as $s) foreach ($ranks as $r) $d[] = $r.$s;
  for ($i=count($d)-1;$i>0;$i--){ $j=random_int(0,$i); [$d[$i],$d[$j]] = [$d[$j],$d[$i]]; }
  return $d;
}
function deal(&$deck){ return array_pop($deck); }
function rv($r){ static $m=['2'=>2,'3'=>3,'4'=>4,'5'=>5,'6'=>6,'7'=>7,'8'=>8,'9'=>9,'T'=>10,'J'=>11,'Q'=>12,'K'=>13,'A'=>14]; return $m[$r]; }
function cr($c){ return $c[0]; } function cs($c){ return $c[1]; }
function is_flush($cards){ $s=[]; foreach($cards as $c){$su=cs($c);$s[$su]=($s[$su]??0)+1;} foreach($s as $su=>$n) if($n>=5) return $su; return false; }
function straight_high($r){ $r=array_values(array_unique($r)); rsort($r); $run=1; for($i=0;$i<count($r)-1;$i++){ if($r[$i]-1===$r[$i+1]){ $run++; if($run>=5) return $r[$i-3]; } else if($r[$i]!==$r[$i+1]){ $run=1; } } if(in_array(14,$r,true)&&in_array(5,$r,true)&&in_array(4,$r,true)&&in_array(3,$r,true)&&in_array(2,$r,true)) return 5; return 0; }
function best5_from7($cards){
  $rvals=array_map(fn($c)=>rv(cr($c)),$cards);
  $fs=is_flush($cards);
  if($fs){ $r=[]; foreach($cards as $c) if(cs($c)===$fs) $r[]=rv(cr($c)); $h=straight_high($r); if($h) return [8,[$h]]; }
  $by=[]; foreach($cards as $c){ $rk=cr($c); $by[$rk]=($by[$rk]??0)+1; }
  $f=[];$t=[];$p=[]; foreach($by as $rk=>$n){ if($n===4)$f[]=rv($rk); elseif($n===3)$t[]=rv($rk); elseif($n===2)$p[]=rv($rk); }
  rsort($f); rsort($t); rsort($p);
  if($f){ $k=max(array_diff($rvals,[max($f)])); return [7,[max($f),$k]]; }
  if($t && (count($t)>=2 || $p)){ $top3=$t[0]; $top2=$p?$p[0]:$t[1]; return [6,[$top3,$top2]]; }
  if($fs){ $flt=[]; foreach($cards as $c) if(cs($c)===$fs) $flt[]=rv(cr($c)); rsort($flt); return [5,array_slice($flt,0,5)]; }
  $sh=straight_high($rvals); if($sh) return [4,[$sh]];
  if($t){ $k=array_values(array_diff($rvals,[$t[0]])); rsort($k); return [3,[$t[0],$k[0],$k[1]]]; }
  if(count($p)>=2){ $top2=array_slice($p,0,2); $k=max(array_values(array_diff($rvals,$top2))); rsort($top2); return [2,[$top2[0],$top2[1],$k]]; }
  if($p){ $k=array_values(array_diff($rvals,[$p[0]])); rsort($k); return [1,[$p[0],$k[0],$k[1],$k[2]]]; }
  rsort($rvals); return [0,array_slice($rvals,0,5)];
}
function cmp_hands($a,$b){
  [$ca,$ta]=best5_from7($a); [$cb,$tb]=best5_from7($b);
  if($ca!==$cb) return $ca<=>$cb; $n=max(count($ta),count($tb));
  for($i=0;$i<$n;$i++){ $va=$ta[$i]??0; $vb=$tb[$i]??0; if($va!==$vb) return $va<=>$vb; }
  return 0;
}

function cpu_decide(&$g){
  $stage=$g['stage'];
  if($stage==='showdown' || $stage==='predeal') return 'check';
  $r=random_int(1,10);
  if($stage==='preflop' && $r<=3) return 'call';
  if($stage==='flop' && $r<=5) return 'call';
  if($r<=2) return 'fold';
  if($r<=5) return 'bet';
  return 'call';
}

function compute_buttons(&$g){
  $stage=$g['stage']; $tc=$g['to_call']; $pstack=$g['player']['stack'];
  $g['buttons']=[]; 
  if($stage==='predeal'){$g['buttons'][]=['a'=>'deal','l'=>'Deal'];return;}
  if($stage==='showdown'){$g['buttons'][]=['a'=>'new_hand','l'=>'New Hand'];return;}
  if($tc>0){ if($pstack>=$tc) $g['buttons'][]=['a'=>'call','l'=>"Call \$$tc"]; }
  else { $g['buttons'][]=['a'=>'check','l'=>'Check']; }
  if($pstack>=$g['min_raise']) $g['buttons'][]=['a'=>($tc>0?'raise':'bet'),'l'=>($tc>0?'Raise':'Bet')];
  $g['buttons'][]=['a'=>'fold','l'=>'Fold'];
}
function start_hand(&$g){
  $g['deck']=new_deck(); 
  $g['player']['cards']=[deal($g['deck']),deal($g['deck'])];
  $g['cpu']['cards']=[deal($g['deck']),deal($g['deck'])];
  $g['pot']=0; $g['to_call']=0; $g['min_raise']=20; $g['stage']='preflop';
  $g['history'][]='--- New hand ---'; $g['history'][]='Cards dealt.';
  compute_buttons($g);
}
function next_stage(&$g){
  if($g['stage']==='preflop'){ $g['board'][0]=deal($g['deck']); $g['board'][1]=deal($g['deck']); $g['board'][2]=deal($g['deck']); $g['stage']='flop'; }
  else if($g['stage']==='flop'){ $g['board'][3]=deal($g['deck']); $g['stage']='turn'; }
  else if($g['stage']==='turn'){ $g['board'][4]=deal($g['deck']); $g['stage']='river'; }
  else if($g['stage']==='river'){ $g['stage']='showdown'; }
  $g['to_call']=0; $g['player']['bet']=0; $g['cpu']['bet']=0; $g['min_raise']=20;
  compute_buttons($g);
}
function showdown(&$g){
  $p=array_merge($g['player']['cards'], array_filter($g['board']));
  $c=array_merge($g['cpu']['cards'], array_filter($g['board']));
  $cmp=cmp_hands($p,$c);
  if($cmp>0){
    $g['last_winner']='player';
    $g['history'][]="Showdown: You win \$".$g['pot'];
    $g['player']['stack'] += $g['pot'];
    $g['pot'] = 0;
  }
  else if($cmp<0){
    $g['last_winner']='cpu';
    $g['history'][]="Showdown: CPU wins \$".$g['pot'];
    $g['cpu']['stack'] += $g['pot'];
    $g['pot'] = 0;
  }
  else {
    $g['last_winner']='split';
    $g['history'][]="Showdown: Split pot \$".$g['pot'];
    $half = intdiv($g['pot'], 2);
    $g['player']['stack'] += $half;
    $g['cpu']['stack'] += ($g['pot'] - $half);
    $g['pot'] = 0;
  }
  $g['stage']='showdown';
  compute_buttons($g);
}

function state_arr(&$g){
  return [
    'stage'=>$g['stage'],
    'player'=>['stack'=>$g['player']['stack'],'bet'=>$g['player']['bet'],'cards'=>$g['player']['cards']],
    'cpu'=>['stack'=>$g['cpu']['stack'],'bet'=>$g['cpu']['bet'],'cards'=>$g['stage']==='showdown'?$g['cpu']['cards']:[null,null]],
    'board'=>$g['board'],
    'pot'=>$g['pot'],
    'to_call'=>$g['to_call'],
    'min_raise'=>$g['min_raise'],
    'buttons'=>$g['buttons'],
    'hint'=>'',
    'history'=>$g['history'],
    'last_winner'=>$g['last_winner']
  ];
}

// ---------- Sessions ----------
if (session_status() !== PHP_SESSION_ACTIVE) {
  session_set_cookie_params(['httponly'=>true,'samesite'=>'Lax']);
  session_start();
}

try {
    $auth = $_COOKIE['auth_token'] ?? '';
    $validatedToken = InputValidator::validateAuthToken($auth);
    
    if ($validatedToken === null) {
        json_out(['ok'=>false,'message'=>'No auth token found — please login.']);
    }
    
    $db = SecureDB::getInstance();
    
    $userQuery = "SELECT username FROM users WHERE auth_token = :token LIMIT 1";
    $user = $db->selectOne($userQuery, ['token' => $validatedToken]);
    
    if ($user === null) {
        json_out(['ok'=>false,'message'=>'User not found']);
    }
    
    $username = $user['username'];
    
    $balanceQuery = "SELECT balance FROM balance WHERE username = :username LIMIT 1";
    $balanceData = $db->selectOne($balanceQuery, ['username' => $username]);
    $balance = $balanceData ? (int)$balanceData['balance'] : 0;
    
    if (!isset($_SESSION['POKER'])) $_SESSION['POKER'] = empty_game($balance);
    $g =& $_SESSION['POKER'];
    $g['player']['stack'] = $balance;
    
    $action = strtolower(InputValidator::sanitizeString($_POST['action'] ?? '', 20));
    $amount = InputValidator::validateInt($_POST['amount'] ?? '0', 0, 999999) ?? 0;
    
    $allowedActions = ['init', 'deal', 'check', 'call', 'bet', 'raise', 'fold', 'new_hand'];
    if (!in_array($action, $allowedActions, true)) {
        $action = 'init';
    }
    
    $initial_stack = $g['player']['stack'];
    
    $persist = function() use ($username, &$g, $initial_stack, $db){
      $final_stack = max(0, (int)$g['player']['stack']);
      
      $updateBalanceQuery = "UPDATE balance SET balance = :balance WHERE username = :username";
      $db->update($updateBalanceQuery, ['balance' => $final_stack, 'username' => $username]);
      
      if ($g['stage'] === 'showdown' && $g['last_winner'] !== null) {
        $payout = $final_stack - $initial_stack;
        
        $statsQuery = "SELECT lifeWin, lifeLost, PokerPlayed, biggestWin, biggestLoss FROM stats_table WHERE username = :username LIMIT 1";
        $stats = $db->selectOne($statsQuery, ['username' => $username]);
        
        if ($stats) {
            $lifeWin = (int)$stats['lifeWin'];
            $lifeLost = (int)$stats['lifeLost'];
            $PokerPlayed = (int)$stats['PokerPlayed'];
            $biggestWin = (int)$stats['biggestWin'];
            $biggestLoss = (int)$stats['biggestLoss'];
            
            $PokerPlayed++;
            if ($payout > 0) {
                $lifeWin += $payout;
                if ($payout > $biggestWin) $biggestWin = $payout;
            } else if ($payout < 0) {
                $lifeLost += abs($payout);
                if (abs($payout) > $biggestLoss) $biggestLoss = abs($payout);
            }
            
            $updateStatsQuery = "UPDATE stats_table SET lifeWin = :lifeWin, lifeLost = :lifeLost, PokerPlayed = :pokerPlayed, biggestWin = :biggestWin, biggestLoss = :biggestLoss WHERE username = :username";
            $db->update($updateStatsQuery, ['lifeWin' => $lifeWin, 'lifeLost' => $lifeLost, 'pokerPlayed' => $PokerPlayed, 'biggestWin' => $biggestWin, 'biggestLoss' => $biggestLoss, 'username' => $username]);
        } else {
            $lifeWin = $payout > 0 ? $payout : 0;
            $lifeLost = $payout < 0 ? abs($payout) : 0;
            $biggestWin = $payout > 0 ? $payout : 0;
            $biggestLoss = $payout < 0 ? abs($payout) : 0;
            
            $insertStatsQuery = "INSERT INTO stats_table (username, lifeWin, lifeLost, PokerPlayed, biggestWin, biggestLoss) VALUES (:username, :lifeWin, :lifeLost, 1, :biggestWin, :biggestLoss)";
            $db->insert($insertStatsQuery, ['username' => $username, 'lifeWin' => $lifeWin, 'lifeLost' => $lifeLost, 'biggestWin' => $biggestWin, 'biggestLoss' => $biggestLoss]);
        }
      }
    };
    
    switch ($action) {
      case 'init': compute_buttons($g); json_out(['ok'=>true,'state'=>state_arr($g),'message'=>'Ready.']); break;
      case 'deal': if ($g['player']['stack'] <= 0) { json_out(['ok'=>false,'message'=>'Insufficient balance.', 'state'=>state_arr($g)]); } start_hand($g); compute_buttons($g); json_out(['ok'=>true,'state'=>state_arr($g),'message'=>'Hand started.']); break;
      case 'check': if ($g['to_call'] > 0) json_out(['ok'=>false,'message'=>'Cannot check.','state'=>state_arr($g)]); $g['history'][]='You check.'; $cpu = cpu_decide($g); if ($cpu === 'bet') { $bet = max(20, min($g['cpu']['stack'], max($g['min_raise'], intdiv(max($g['pot'],40),2)))); $g['cpu']['stack'] -= $bet; $g['cpu']['bet'] += $bet; $g['pot'] += $bet; $g['to_call'] = $bet; $g['min_raise'] = max(20, $bet * 2); $g['history'][]="CPU bets \${$bet}."; } else { $g['history'][]='CPU checks.'; if ($g['stage']==='river') { showdown($g); } else { next_stage($g); } } compute_buttons($g); $persist(); json_out(['ok'=>true,'state'=>state_arr($g),'message'=>'Action processed.']); break;
      case 'call': if ($g['to_call'] <= 0) json_out(['ok'=>false,'message'=>'Nothing to call.','state'=>state_arr($g)]); $call = min($g['to_call'], $g['player']['stack']); if ($call <= 0) json_out(['ok'=>false,'message'=>'Insufficient balance.','state'=>state_arr($g)]); $g['player']['stack'] -= $call; if ($g['player']['stack'] < 0) $g['player']['stack'] = 0; $g['player']['bet'] += $call; $g['pot'] += $call; $g['to_call'] = 0; $g['history'][]="You call \${$call}."; if ($g['stage']==='river') { showdown($g); } else { next_stage($g); } compute_buttons($g); $persist(); json_out(['ok'=>true,'state'=>state_arr($g),'message'=>'Next stage.']); break;
      case 'bet': case 'raise': $min = max(20, (int)$g['min_raise']); $amt = max($min, min($amount, $g['player']['stack'])); if ($amt < $min) json_out(['ok'=>false,'message'=>'Bet too small.','state'=>state_arr($g)]); if ($amt <= 0) json_out(['ok'=>false,'message'=>'Insufficient balance.','state'=>state_arr($g)]); $g['player']['stack'] -= $amt; if ($g['player']['stack'] < 0) $g['player']['stack'] = 0; $g['player']['bet'] += $amt; $g['pot'] += $amt; $old_to_call = $g['to_call']; $g['to_call'] = $amt; $raise_size = $amt - $old_to_call; $g['min_raise'] = max(20, $amt + $raise_size); $g['history'][]= ($action==='bet'?'You bet ':'You raise ')."\${$amt}."; $cpu = cpu_decide($g); if ($cpu === 'call' && $g['cpu']['stack'] >= $g['to_call']) { $call = min($g['to_call'], $g['cpu']['stack']); $g['cpu']['stack'] -= $call; $g['cpu']['bet'] += $call; $g['pot'] += $call; $g['to_call'] = 0; $g['history'][]="CPU calls \${$call}."; if ($g['stage']==='river') { showdown($g); } else { next_stage($g); } } else if ($cpu === 'fold') { $g['history'][]="CPU folds. You win \$".$g['pot']."."; $g['player']['stack'] += $g['pot']; $g['last_winner']='player'; $g['pot'] = 0; $g['to_call']=0; $g['stage'] = 'showdown'; } compute_buttons($g); $persist(); json_out(['ok'=>true,'state'=>state_arr($g),'message'=>'Action processed.','result'=>['winner'=>$g['last_winner']??null]]); break;
      case 'fold': $g['history'][]='You fold.'; $g['last_winner']='cpu'; $g['cpu']['stack'] += $g['pot']; $g['history'][]="CPU wins \$".$g['pot']."."; $g['pot']=0; $g['to_call']=0; $g['stage']='showdown'; compute_buttons($g); $persist(); json_out(['ok'=>true,'state'=>state_arr($g),'message'=>'Hand over.','result'=>['winner'=>'cpu']]); break;
      case 'new_hand': $g['stage']='predeal'; $g['board']=[null,null,null,null,null]; $g['player']['bet']=0; $g['cpu']['bet']=0; $g['player']['cards']=[null,null]; $g['cpu']['cards']=[null,null]; $g['pot']=0; $g['to_call']=0; $g['min_raise']=20; $g['last_winner']=null; compute_buttons($g); $persist(); json_out(['ok'=>true,'state'=>state_arr($g),'message'=>'Start a new hand.']); break;
      default: compute_buttons($g); json_out(['ok'=>true,'state'=>state_arr($g),'message'=>'Ready.']); break;
    }
    
} catch (Exception $e) {
    error_log("Poker error: " . $e->getMessage());
    http_response_code(500);
    json_out(['ok'=>false,'message'=>'Server error']);
}