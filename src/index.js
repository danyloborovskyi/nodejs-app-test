const message = 'Hello world';

console.log(message);
// import fs from 'node:fs';

// fs.writeFileSync('output.txt', 'Привіт з Node.js!', 'utf8');

import fs from 'node:fs/promises';

await fs.writeFile('output.txt', 'Привіт з Nodesfdaf.js!', 'utf8');
console.log('Дані успішно записані у файл.');

await fs.appendFile('output.txt', '\\nЩе один рядок', 'utf8');
console.log('Дані успішно додані у файл.');

await fs.rename('output.txt', 'newfile.txt');
console.log('Файл успішно перейменовано.');

await fs.unlink('newFile.txt');
console.log('Файл успішно видалено.');

// const buffer = await fs.readFile('hello.txt');
// console.log(buffer.toString('utf-8')); // Hello World!
