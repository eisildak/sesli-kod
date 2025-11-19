export const parseCommand = (transcript, currentCode, cursorPosition) => {
    let newCode = currentCode;
    let newCursorPosition = cursorPosition;
    let feedback = '';

    const lowerTranscript = transcript.toLowerCase().trim();

    // Symbol mapping
    const symbolMap = {
        'süslü parantez aç': '{',
        'süslü parantez kapat': '}',
        'parantez aç': '(',
        'parantez kapat': ')',
        'köşeli parantez aç': '[',
        'köşeli parantez kapat': ']',
        'eşittir': '=',
        'artı': '+',
        'eksi': '-',
        'çarpı': '*',
        'bölü': '/',
        'noktalı virgül': ';',
        'iki nokta': ':',
        'tırnak': '"',
        'tek tırnak': "'",
        'virgül': ',',
        'nokta': '.',
        'büyüktür': '>',
        'küçüktür': '<',
        'boşluk': ' ',
        'yeni satır': '\n',
        'tab': '\t',
        'fonksiyon': 'function',
        'değişken': 'const', // or let, defaulting to const
        'eğer': 'if',
        'değilse': 'else',
        'döndür': 'return',
        'konsol yaz': 'console.log',
    };

    // Check for direct commands
    if (lowerTranscript === 'satırı sil') {
        // Simple logic to delete the last line or current line
        const lines = newCode.split('\n');
        lines.pop();
        newCode = lines.join('\n');
        feedback = 'Satır silindi';
        return { newCode, feedback };
    }

    if (lowerTranscript === 'hepsini sil') {
        newCode = '';
        feedback = 'Tüm kod silindi';
        return { newCode, feedback };
    }

    // Replace symbols
    let processedText = lowerTranscript;

    // Sort keys by length desc to match longest phrases first
    const sortedKeys = Object.keys(symbolMap).sort((a, b) => b.length - a.length);

    sortedKeys.forEach(key => {
        const regex = new RegExp(key, 'g');
        processedText = processedText.replace(regex, symbolMap[key]);
    });

    // Append to code (simple append for now, could be cursor based later)
    // If the previous char was not a space and the new one isn't a symbol that needs no space, maybe add space?
    // For now, raw append.

    if (newCode) {
        newCode += ' ' + processedText;
    } else {
        newCode = processedText;
    }

    return { newCode, feedback: processedText };
};
