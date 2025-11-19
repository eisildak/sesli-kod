import { useState, useEffect, useRef } from 'react';

const useTextToSpeech = () => {
    const [isSpeaking, setIsSpeaking] = useState(false);
    const synthRef = useRef(window.speechSynthesis);

    const speak = (text) => {
        if (synthRef.current.speaking) {
            console.error('speechSynthesis.speaking');
            return;
        }

        if (text !== '') {
            const utterThis = new SpeechSynthesisUtterance(text);
            utterThis.onend = function (event) {
                setIsSpeaking(false);
            };
            utterThis.onerror = function (event) {
                console.error('SpeechSynthesisUtterance.onerror');
                setIsSpeaking(false);
            };

            utterThis.lang = 'tr-TR';
            utterThis.rate = 1.0;

            setIsSpeaking(true);
            synthRef.current.speak(utterThis);
        }
    };

    const cancel = () => {
        if (synthRef.current) {
            synthRef.current.cancel();
            setIsSpeaking(false);
        }
    };

    return { speak, cancel, isSpeaking };
};

export default useTextToSpeech;
