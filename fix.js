const fs = require('fs');

const dir = fs.readdirSync('.');

dir.forEach((d) => {
    if ( d.indexOf(' ' ) > -1 ) {
        const path = `${__dirname}/${d}`;
        const f = fs.readFileSync(path);
        fs.writeFileSync(`${__dirname}/${d.replace(/ /g, '-')}`, f);
        fs.unlinkSync(path);
    }
})