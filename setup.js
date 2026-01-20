// const fs=require("fs")
// const path=require("path")
// if(!fs.existsSync("modules")) {
// fs.mkdirSync("modules")
// }
// fs.writeFileSync(
// path.join("modules", "mathModule.js"),
// `function qoshish(a, b) {
// return a+b;
// }
// function ayirish(a, b) {
// return a-b;
// }
// function chiqarish (natija) {
// console.log("Natija:", natija)
// }
// module.export={qoshish, ayirish, chiqarish}
// `
// );
// fs.writeFileSync(
// "index.js",
// `const math=require("./modules/mathModule");
// const a=10
// const b=5
// math.chiqarish(math.qoshish(a+b))
// maht.chiqarish(math.ayirish(a-b))
//  `
// )
// fs.writeFileSync("hello.txt", "Salom, dunyo!")
// const text=fs.readFileSync("hello.txt", "utf8")
// console.log("Fayldan o'qildi:", text);

// let numbers = [];

// for (let i = 0; i < 10; i++) {
//   numbers.push(Math.floor(Math.random() * 100));
// }

// const buffer = Buffer.from(numbers.join(","));

// fs.writeFileSync("numbers.bin", buffer);

// const readBuffer = fs.readFileSync("numbers.bin");
// console.log("Bufferdan o'qildi:", readBuffer.toString());

// const fs=require("fs")
// fs.mkdir("html", (error) => {
//     if(error) console.log(error);
    
// })
// fs.appendFileSync("html/html.js", "Salom Html")
// const fs=require("fs")
// fs.mkdir("static", (error) =>{
// if (error) console.log(error);
// })
// fs.appendFileSync("static/script.js", "salom dunyo")
// fs.appendFileSync("static/script.ts", "123")
// fs.appendFileSync("static/style.css", "margin 0")
// fs.appendFileSync("static/go.mod", "dota")
// fs.appendFileSync("static/go.sum", "mening ismin:Murod")
// fs.appendFileSync("static/golang-todo-app", "oyinlar")
// fs.appendFileSync("static/main.go", "salom")
// fs.appendFileSync("static/README.md", "log123")
const fs=require("fs")
fs.appendFileSync(".gitignore", "node_modules")