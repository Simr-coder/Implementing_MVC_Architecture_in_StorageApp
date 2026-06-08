import path from 'path'
import process from 'process'
console.log(path._makeLong('\\///kkk/contact'));
console.log(path._makeLong('./kkk/\\//contact'));
// console.log(path.dirname('Program Files/nodejs'));
console.log(path.join('./test','./hello/hii'));
console.log(path.normalize('./../text.ty/./ll////hgf'));
console.log(path.normalize('/7889/'));
console.log(import.meta.dirname);
