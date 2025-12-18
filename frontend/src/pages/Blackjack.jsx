import { useState, useEffect, useMemo, useRef } from 'react'
//import { useNavigate } from 'react-router-dom'
import "./Blackjack.css";

// Import all card images
import ace_of_clubs from '../assets/cards/ace_of_clubs.png';
import ace_of_diamonds from '../assets/cards/ace_of_diamonds.png';
import ace_of_hearts from '../assets/cards/ace_of_hearts.png';
import ace_of_spades from '../assets/cards/ace_of_spades.png';
import card_back from '../assets/cards/card_back.png';
import jack_of_clubs from '../assets/cards/jack_of_clubs2.png';
import jack_of_diamonds from '../assets/cards/jack_of_diamonds2.png';
import jack_of_hearts from '../assets/cards/jack_of_hearts2.png';
import jack_of_spades from '../assets/cards/jack_of_spades2.png';
import king_of_clubs from '../assets/cards/king_of_clubs2.png';
import king_of_diamonds from '../assets/cards/king_of_diamonds2.png';
import king_of_hearts from '../assets/cards/king_of_hearts2.png';
import king_of_spades from '../assets/cards/king_of_spades2.png';
import queen_of_clubs from '../assets/cards/queen_of_clubs2.png';
import queen_of_diamonds from '../assets/cards/queen_of_diamonds2.png';
import queen_of_hearts from '../assets/cards/queen_of_hearts2.png';
import queen_of_spades from '../assets/cards/queen_of_spades2.png';
import two_of_clubs from '../assets/cards/2_of_clubs.png';
import two_of_diamonds from '../assets/cards/2_of_diamonds.png';
import two_of_hearts from '../assets/cards/2_of_hearts.png';
import two_of_spades from '../assets/cards/2_of_spades.png';
import three_of_clubs from '../assets/cards/3_of_clubs.png';
import three_of_diamonds from '../assets/cards/3_of_diamonds.png';
import three_of_hearts from '../assets/cards/3_of_hearts.png';
import three_of_spades from '../assets/cards/3_of_spades.png';
import four_of_clubs from '../assets/cards/4_of_clubs.png';
import four_of_diamonds from '../assets/cards/4_of_diamonds.png';
import four_of_hearts from '../assets/cards/4_of_hearts.png';
import four_of_spades from '../assets/cards/4_of_spades.png';
import five_of_clubs from '../assets/cards/5_of_clubs.png';
import five_of_diamonds from '../assets/cards/5_of_diamonds.png';
import five_of_hearts from '../assets/cards/5_of_hearts.png';
import five_of_spades from '../assets/cards/5_of_spades.png';
import six_of_clubs from '../assets/cards/6_of_clubs.png';
import six_of_diamonds from '../assets/cards/6_of_diamonds.png';
import six_of_hearts from '../assets/cards/6_of_hearts.png';
import six_of_spades from '../assets/cards/6_of_spades.png';
import seven_of_clubs from '../assets/cards/7_of_clubs.png';
import seven_of_diamonds from '../assets/cards/7_of_diamonds.png';
import seven_of_hearts from '../assets/cards/7_of_hearts.png';
import seven_of_spades from '../assets/cards/7_of_spades.png';
import eight_of_clubs from '../assets/cards/8_of_clubs.png';
import eight_of_diamonds from '../assets/cards/8_of_diamonds.png';
import eight_of_hearts from '../assets/cards/8_of_hearts.png';
import eight_of_spades from '../assets/cards/8_of_spades.png';
import nine_of_clubs from '../assets/cards/9_of_clubs.png';
import nine_of_diamonds from '../assets/cards/9_of_diamonds.png';
import nine_of_hearts from '../assets/cards/9_of_hearts.png';
import nine_of_spades from '../assets/cards/9_of_spades.png';
import ten_of_clubs from '../assets/cards/10_of_clubs.png';
import ten_of_diamonds from '../assets/cards/10_of_diamonds.png';
import ten_of_hearts from '../assets/cards/10_of_hearts.png';
import ten_of_spades from '../assets/cards/10_of_spades.png';


export default function Blackjack() {
//   const [formData, setFormData] = useState({
//     bet: ""
//   });

    const [message, setMessage] = useState('')
    const showMessage = (text) => {
        setMessage(text)
        setTimeout(() => setMessage(''), 3000)
    }

    const [balance, setBalance] = useState(0);
    const [bet, setBet] = useState(0);
    const [dealer_faceup, setFaceup] = useState(0);
    const [dealer_facedown, setFacedown] = useState(0);
    const [current_player_cards, setCurrentPlayerCards] = useState("");
    const [all_player_cards, setAllPlayerCards] = useState("");
    const [dealer_extra_cards, setDealerExtraCards] = useState("");
    const [all_dealer_extra_cards, setAllDealerExtraCards] = useState("");
    const [numHits, setNumHits] = useState(0);
    const [playerBust, setPlayerBust] = useState(0);

    const [isFacedown, setisFacedown] = useState(true);
    const [result_message, setResultMessage] = useState("");
    const [isGameEnded, setGameEnd] = useState(false);
    const [cardsDealt, setCardsDealt] = useState(false); //false = deal button visible, true = hit and stand visible, cards visible
    const [betZero, setBetZero] = useState(false);
    const [balanceLow, setBalanceLow] = useState(false);
    const bustProcessedRef = useRef(false);

    const formatBet = (num) => num.toString().padStart(3, "0");
    const increaseBet = () => setBet((prev) => Math.min(prev + 1, 999));
    const decreaseBet = () => setBet((prev) => Math.max(prev - 1, 0));

    // useEffect(() => {
    //     if (shouldSave) {
    //         (async () => {
    //             await setValues();
    //             setShouldSave(false);
    //         })();
    //     }
    // }, [shouldSave]);

    // fetch values from PHP using username cookie
    const fetchGameData = async () => {
        try {
            const res = await fetch('http://localhost:8000/api/Blackjack.php', {
                credentials: 'include',
            });
            const data = await res.json();
            if (data && typeof data === 'object') {
                if ('bet' in data) setBet(Number(data.bet) || 0);
                if ('dealer_faceup' in data) setFaceup(data.dealer_faceup);
                if ('dealer_facedown' in data) setFacedown(data.dealer_facedown);
                if ('player_cards' in data) setAllPlayerCards(data.player_cards);
                if ('dealer_extra_cards' in data) setAllDealerExtraCards(data.dealer_extra_cards);
            }
            if (data && data.error) {
                console.error(data.error);
                showMessage('Failed to load game info: ' + data.error);
            }
            return data;
        } catch (err) {
            console.error('Fetch error:', err);
            showMessage('Error connecting to server: ' + err.message);
            return null;
        }
    };

    useEffect(() => {
        fetchGameData();
    }, [])

    const fetchBalance = async () => {
        try {
            const res = await fetch(
                "http://localhost:8000/api/balance.php",
                {
                    method: "GET",
                    credentials: "include",
                }
            );
            const data = await res.json();
            if (data.ok) {
                setBalance(data.balance);
            } else {
                console.error("Balance error:", data.message);
            }
        } catch (err) {
            console.error("Failed to fetch balance:", err);
        }
    };
    
    useEffect(() => {
        fetchBalance();
    }, [])

    const setValues = async (overrideBet = bet) => {
        try {
          const response = await fetch(
            'http://localhost:8000/api/Blackjack.php',
            {
              method: 'POST',
              credentials: 'include',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ bet: overrideBet }),
            }
          );
            let data = null;
            try { data = await response.json(); } catch {}
            if (response.ok) {
                showMessage('Initialized successfully');
            } else {
                if (data) console.error(data);
                showMessage((data && (data.message || data.error)) || 'Failed to initialize');
            }
        } catch (err) {
            console.error(err);
            showMessage('Error connecting to server');
        }
    }

    const updateBalance = async () => {
        try {
            const response = await fetch(
                'http://localhost:8000/api/Blackjack.php',
                {
                    method: 'PATCH',
                    credentials: 'include',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ hits: numHits }),
                }
            );
            let data = null;
            try { data = await response.json(); } catch {}
            if (response.ok) {
                showMessage('Updated balance successfully');
            } else {
                if (data) console.error(data);
                showMessage((data && (data.message || data.error)) || 'Failed to update');
            }
        } catch (err) {
            console.error(err);
            showMessage('Error connecting to server');
        }
    }
    
    function createcard({number}) {
    let cardnum = number-1;
    const cardvalue = Math.floor((cardnum)/4) + 1;
    let cardsuit = "";

    if (cardnum % 4 == 0) {
        cardsuit = "spades";
    } else if (cardnum % 4 == 1) {
        cardsuit = "hearts";
    } else if (cardnum % 4 == 2) {
        cardsuit = "clubs";
    } else if (cardnum % 4 == 3) {
        cardsuit = "diamonds";
    }

    if (cardvalue == 1) {
        let alt = "ace of " + cardsuit;
        if (cardsuit == "spades") {
            return <img className="cards" src={ace_of_spades} alt={alt}></img>
        } else if (cardsuit == "hearts") {
            return <img className="cards" src={ace_of_hearts} alt={alt}></img>
        } else if (cardsuit == "clubs") {
            return <img className="cards" src={ace_of_clubs} alt={alt}></img>
        } else if (cardsuit == "diamonds") {
            return <img className="cards" src={ace_of_diamonds} alt={alt}></img>
        }
    } else if (cardvalue == 2) {
        let alt = "two of " + cardsuit;
        if (cardsuit == "spades") {
            return <img className="cards" src={two_of_spades} alt={alt}></img>
        } else if (cardsuit == "hearts") {
            return <img className="cards" src={two_of_hearts} alt={alt}></img>
        } else if (cardsuit == "clubs") {
            return <img className="cards" src={two_of_clubs} alt={alt}></img>
        } else if (cardsuit == "diamonds") {
            return <img className="cards" src={two_of_diamonds} alt={alt}></img>
        }
    } else if (cardvalue == 3) {
        let alt = "three of " + cardsuit;
        if (cardsuit == "spades") {
            return <img className="cards" src={three_of_spades} alt={alt}></img>
        } else if (cardsuit == "hearts") {
            return <img className="cards" src={three_of_hearts} alt={alt}></img>
        } else if (cardsuit == "clubs") {
            return <img className="cards" src={three_of_clubs} alt={alt}></img>
        } else if (cardsuit == "diamonds") {
            return <img className="cards" src={three_of_diamonds} alt={alt}></img>
        }
    } else if (cardvalue == 4) {
        let alt = "four of " + cardsuit;
        if (cardsuit == "spades") {
            return <img className="cards" src={four_of_spades} alt={alt}></img>
        } else if (cardsuit == "hearts") {
            return <img className="cards" src={four_of_hearts} alt={alt}></img>
        } else if (cardsuit == "clubs") {
            return <img className="cards" src={four_of_clubs} alt={alt}></img>
        } else if (cardsuit == "diamonds") {
            return <img className="cards" src={four_of_diamonds} alt={alt}></img>
        }
    } else if (cardvalue == 5) {
        let alt = "five of " + cardsuit;
        if (cardsuit == "spades") {
            return <img className="cards" src={five_of_spades} alt={alt}></img>
        } else if (cardsuit == "hearts") {
            return <img className="cards" src={five_of_hearts} alt={alt}></img>
        } else if (cardsuit == "clubs") {
            return <img className="cards" src={five_of_clubs} alt={alt}></img>
        } else if (cardsuit == "diamonds") {
            return <img className="cards" src={five_of_diamonds} alt={alt}></img>
        }
    } else if (cardvalue == 6) {
        let alt = "six of " + cardsuit;
        if (cardsuit == "spades") {
            return <img className="cards" src={six_of_spades} alt={alt}></img>
        } else if (cardsuit == "hearts") {
            return <img className="cards" src={six_of_hearts} alt={alt}></img>
        } else if (cardsuit == "clubs") {
            return <img className="cards" src={six_of_clubs} alt={alt}></img>
        } else if (cardsuit == "diamonds") {
            return <img className="cards" src={six_of_diamonds} alt={alt}></img>
        }
    } else if (cardvalue == 7) {
        let alt = "seven of " + cardsuit;
        if (cardsuit == "spades") {
            return <img className="cards" src={seven_of_spades} alt={alt}></img>
        } else if (cardsuit == "hearts") {
            return <img className="cards" src={seven_of_hearts} alt={alt}></img>
        } else if (cardsuit == "clubs") {
            return <img className="cards" src={seven_of_clubs} alt={alt}></img>
        } else if (cardsuit == "diamonds") {
            return <img className="cards" src={seven_of_diamonds} alt={alt}></img>
        }
    } else if (cardvalue == 8) {
        let alt = "eight of " + cardsuit;
        if (cardsuit == "spades") {
            return <img className="cards" src={eight_of_spades} alt={alt}></img>
        } else if (cardsuit == "hearts") {
            return <img className="cards" src={eight_of_hearts} alt={alt}></img>
        } else if (cardsuit == "clubs") {
            return <img className="cards" src={eight_of_clubs} alt={alt}></img>
        } else if (cardsuit == "diamonds") {
            return <img className="cards" src={eight_of_diamonds} alt={alt}></img>
        }
    } else if (cardvalue == 9) {
        let alt = "nine of " + cardsuit;
        if (cardsuit == "spades") {
            return <img className="cards" src={nine_of_spades} alt={alt}></img>
        } else if (cardsuit == "hearts") {
            return <img className="cards" src={nine_of_hearts} alt={alt}></img>
        } else if (cardsuit == "clubs") {
            return <img className="cards" src={nine_of_clubs} alt={alt}></img>
        } else if (cardsuit == "diamonds") {
            return <img className="cards" src={nine_of_diamonds} alt={alt}></img>
        }
    } else if (cardvalue == 10) {
        let alt = "ten of " + cardsuit;
        if (cardsuit == "spades") {
            return <img className="cards" src={ten_of_spades} alt={alt}></img>
        } else if (cardsuit == "hearts") {
            return <img className="cards" src={ten_of_hearts} alt={alt}></img>
        } else if (cardsuit == "clubs") {
            return <img className="cards" src={ten_of_clubs} alt={alt}></img>
        } else if (cardsuit == "diamonds") {
            return <img className="cards" src={ten_of_diamonds} alt={alt}></img>
        }
    } else if (cardvalue == 11) {
        let alt = "jack of " + cardsuit;
        if (cardsuit == "spades") {
            return <img className="cards" src={jack_of_spades} alt={alt}></img>
        } else if (cardsuit == "hearts") {
            return <img className="cards" src={jack_of_hearts} alt={alt}></img>
        } else if (cardsuit == "clubs") {
            return <img className="cards" src={jack_of_clubs} alt={alt}></img>
        } else if (cardsuit == "diamonds") {
            return <img className="cards" src={jack_of_diamonds} alt={alt}></img>
        }
    } else if (cardvalue == 12) {
        let alt = "queen of " + cardsuit;
        if (cardsuit == "spades") {
            return <img className="cards" src={queen_of_spades} alt={alt}></img>
        } else if (cardsuit == "hearts") {
            return <img className="cards" src={queen_of_hearts} alt={alt}></img>
        } else if (cardsuit == "clubs") {
            return <img className="cards" src={queen_of_clubs} alt={alt}></img>
        } else if (cardsuit == "diamonds") {
            return <img className="cards" src={queen_of_diamonds} alt={alt}></img>
        }
    } else if (cardvalue == 13) {
        let alt = "king of " + cardsuit;
        if (cardsuit == "spades") {
            return <img className="cards" src={king_of_spades} alt={alt}></img>
        } else if (cardsuit == "hearts") {
            return <img className="cards" src={king_of_hearts} alt={alt}></img>
        } else if (cardsuit == "clubs") {
            return <img className="cards" src={king_of_clubs} alt={alt}></img>
        } else if (cardsuit == "diamonds") {
            return <img className="cards" src={king_of_diamonds} alt={alt}></img>
        }
    }
    }

    const playerCardsCreate = useMemo(() => {
        let cards = current_player_cards.split(',');
        return cards.map((element, index) => 
            createcard({number: parseInt(element)})
        );
    }, [current_player_cards]);

    const dealerCardsCreate = useMemo(() => {
        const extra = (dealer_extra_cards || "")
            .split(',')
            .filter((s) => s !== '' && s !== '0')
            .map((s) => parseInt(s));

        const cards = [dealer_faceup, dealer_facedown, ...extra];

        return cards.map((num, index) => {
            if (index === 1 && isFacedown) {
                return <img className="cards" src={card_back} alt="hidden card"></img>;
            }
            return createcard({ number: parseInt(num) });
        });
        
    }, [dealer_faceup, dealer_facedown, dealer_extra_cards, isFacedown]);

    //only called after stand
    function getDealerTotal() {
        const cards = dealer_extra_cards.split(",");
        let total = 0;
        let numAces = 0;

        let faceup_value = Math.floor((parseInt(dealer_faceup)-1)/4) + 1;
        let facedown_value = Math.floor((parseInt(dealer_facedown)-1)/4) + 1;
        if (faceup_value > 10) {
            faceup_value = 10;
        }
        if (facedown_value > 10) {
            facedown_value = 10;
        }

        if (faceup_value == 1 && facedown_value == 10 || faceup_value == 10 && facedown_value == 1) {
            return 21;
        }

        //add faceup value
        if (faceup_value == 1) {
            numAces = numAces + 1;
        } else {
            total = total + faceup_value;
        }

        //add facedown value
        if (facedown_value == 1) {
            numAces = numAces + 1;
        } else {
            total = total + facedown_value;
        }

        if (!(cards[0] == 0)) {
            cards.forEach(element => {
                let e = Math.floor((parseInt(element)-1)/4) + 1;
                if (e > 10) {
                    e = 10;
                }
                if (e == 1) {
                    numAces = numAces + 1; //add A's last
                } else {
                    total = total + e;
                }
            });
        }

        while (numAces != 0) {
            if ((total + 11) > (21 - (numAces-1))) { //if adding 11 would bust, add 1 instead
                total = total + 1;
            } else {
                total = total + 11;
            }
            numAces = numAces - 1;
        }

        if (total > 21) {
            return "BUST";
        } else {
            return total;
        }
    }

    function getPlayerTotal() {
        const cards = current_player_cards.split(",");
        let total = 0;
        let numAces = 0;

        if (!(cards[0] == 0)) {
            cards.forEach(element => {
                let e = Math.floor((parseInt(element)-1)/4) + 1;
                if (e > 10) {
                    e = 10;
                }
                if (e == 1) {
                    numAces = numAces + 1; //add A's last
                } else {
                    total = total + e;
                }
            });
        }

        while (numAces != 0) {
            if ((total + 11) > (21 - (numAces-1))) { //if adding 11 would bust, add 1 instead
                total = total + 1;
            } else {
                total = total + 11;
            }
            numAces = numAces - 1;
        }

        if (total > 21) {
            if (!isGameEnded && !bustProcessedRef.current) {
                bustProcessedRef.current = true;
                playerBusted();
            }
            return "BUST";
        } else {
            return total;
        }
    }
    
    function hit() {
        let cards = all_player_cards.split(',');
        let newCard = "";
        if (!(cards[numHits + 2] == null)) {
            newCard = "," + cards[numHits + 2];
        }
        let new_player_cards = current_player_cards + newCard;
        setNumHits(numHits + 1);
        return new_player_cards;
    }

    async function deal() {
        setBetZero(false);
        setBalanceLow(false);
        bustProcessedRef.current = false;
        if (bet == 0) {
            setBetZero(true);
        } else if (bet > balance) {
            setBalanceLow(true);
        } else {
            await setValues();
            const data = await fetchGameData();
            if (data && typeof data === 'object') {
                const pcs = (data.player_cards || '').split(',');
                const twocs = pcs.slice(0, 2).join(',');
                setFacedown(data.dealer_facedown);
                setFaceup(data.dealer_faceup);
                setCurrentPlayerCards(twocs);
                setisFacedown("hidden");
                setCardsDealt(true);
            }
            return "";
        }
    }

    async function stand() {
        await updateBalance();
        const data = await fetchGameData();
        if (data && typeof data === 'object') {
            setisFacedown(false);
            setResultMessage(data.result_message);
            setGameEnd(true);
            setDealerExtraCards(all_dealer_extra_cards);
        }
        return "";
    }

    async function playerBusted() {
        await updateBalance();
        const data = await fetchGameData();
        if (data && typeof data === 'object') {
            setisFacedown(false);
            setResultMessage(data.result_message);
            setGameEnd(true);
            setDealerExtraCards("");
        }
        return "";
    }

    async function playAgain() {
        //setFacedown(0);
        //setFaceup(0);
        
        //setAllDealerExtraCards("");
        //setAllPlayerCards("");

        setBet(0);
        await setValues(0);
    
        setCurrentPlayerCards("");
        setDealerExtraCards("");

        setisFacedown(true);
        setResultMessage("");
        setGameEnd(false);
        setBetZero(false);
        setBalanceLow(false);
        setCardsDealt(false);

        setNumHits(0);
        bustProcessedRef.current = false;

        await fetchBalance();
    }

    return (
        
        <div className="profile-container">
            {/* navigation bar start */}
            <nav className="nav-bar">
                <button onClick={() => navigate("/LandingPage")}>Games</button>
                <button>Shop</button>
                <button>Leaderboard</button>
            </nav>
            {/* navigation bar end */}
            <div>
                <br></br>
                
                {cardsDealt ? ( //cards dealt
                <>
                    {isGameEnded ? ( //game ended
                    <>
                        <>
                            <div className="displaynumbers">
                                Bet: {bet}
                            </div>

                            <br></br>

                            <div className="displaynumbers">
                                {getDealerTotal()}
                            </div>

                            <br></br>

                            <div className="cardalign">
                                {dealerCardsCreate}
                            </div>
                            
                            <br></br>

                            <div className="displaynumbers">
                                {getPlayerTotal()}
                            </div>

                            <br></br>

                            <div className="cardalign">
                                {playerCardsCreate}
                            </div>
                        
                        

                        <br></br>
                    

                        <div className="form-panel">
                            <div>
                                <div className="displayendtext">{result_message}</div>
                            </div>
                        </div>

                        <div className="form-panel">
                            <button className="button" onClick={() => {playAgain()}}>
                                Play Again
                            </button>
                        </div>
                        
                        </>
                    </>
                    ):( //game not ended
                    <>
                        <div className="displaynumbers">
                                Bet: {bet}
                            </div>

                        <br></br>
                        
                        <div className="displaynumbers">
                            Dealer: ?
                        </div>

                        <br></br>

                        <div className="cardalign">
                            {dealerCardsCreate}
                        </div>

                        <br></br>

                        <div className="displaynumbers">
                            Player: {getPlayerTotal()}
                        </div>

                        <br></br>

                        <div className="cardalign">
                            {playerCardsCreate}
                            
                        </div>

                        <br></br>
                    
                        <div className="form-panel">
                            <button className="button" onClick={() => {
                                setCurrentPlayerCards(hit());
                            }}>
                                Hit
                            </button>
                            &nbsp;
                            <button className="button" onClick={() => {
                                stand();
                            }}>
                                Stand
                            </button>
                        </div>

                        <br></br>
                    
                    
                    </>
                    )}
                </>
                ) : ( //cards not dealt
                <>
                    {/* input bet */}
                    <div className="heading">Set Bet!</div>
                    
                    {/* bet number & arrows */}
                    <div className="form-panel">
                        <div className="control-panel">
                            <div className="digital-screen">{formatBet(bet)}</div>
                        </div>
                    </div>

                    <br></br>

                    <div className="form-panel">
                        <div className="control-panel">
                            <div className="arrow-buttons">
                                <button className="arrow-btn up" onClick={increaseBet}>
                                    ▲
                                </button>
                                <button className="arrow-btn down" onClick={decreaseBet}>
                                    ▼
                                </button>
                            </div>
                        </div>
                    </div>

                    <br></br>

                    {/* post data here to the backend */}
                    {/* randomly generate cards & post */}
                    <div className="form-panel">
                        <button className="button" onClick={() => {
                            deal();
                        }}>
                            Deal
                        </button>
                    </div>

                    <br></br>

                    <div className="displaynumbers">
                        Balance: {balance}
                    </div>

                    {betZero ? ( //bet is zero (true)
                        <>
                            <br></br>
                            <div className="message">Please enter a bet higher than 0!</div>
                        </>
                    ):( //bet is no zero (false)
                        <>
                        </>
                    )}

                    {balanceLow ? ( //bet is zero (true)
                        <>
                            <br></br>
                            <div className="message">Not enough points in your balance for that bet!</div>
                        </>
                    ):( //bet is no zero (false)
                        <>
                        </>
                    )}
                </>
                )}
                
            </div>
        </div>
        
    );
}