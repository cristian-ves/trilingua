# Trilingua

A web IDE and compiler for three invented languages that work together in one program. It analyzes all three, translates them to an intermediate code (quadruples), generates 64-bit RISC-V assembly, assembles and links it, and runs it in an emulator with an interactive console.

**Live demo:** https://trilingua.netlify.app (the backend sleeps when idle, so the first request can take about a minute)

## Screenshots

**Compile and run a program written in all three languages**

![Compile and run a program written in all three languages](docs/screenshots/run.jpg)

**Semantic errors with their line and column**

![Semantic errors with their line and column](docs/screenshots/errors.jpg)

**Generated intermediate code (quadruples)**

![Generated intermediate code (quadruples)](docs/screenshots/quadruples.jpg)

**Generated RISC-V 64-bit assembly**

![Generated RISC-V 64-bit assembly](docs/screenshots/assembly.jpg)

## The three languages

| Language | File | Style |
| :--- | :--- | :--- |
| Pig Latin | `.pig` | The entry point. Imports files written in the other two. |
| Y? | `.y` | Procedural, with significant indentation: functions and structures. |
| Zetarian | `.z` | Object oriented, Java style: classes, inheritance, overloading, arrays. |

## Pipeline

1. Lexical and syntactic analysis with ANTLR4 grammars.
2. Semantic analysis: types, scopes and cross-file imports, with line and column errors.
3. Quadruple generation.
4. Translation to RISC-V, assembly and linking with binutils.
5. Execution with `qemu-riscv64`, streaming input and output to the browser.

## Try it

Create these three files in the IDE (also in [`examples/`](examples)), open `main.pig` and press **Compile & Run**.

`main.pig`

```
import mate.y
import clases.Robot.z

VARIABILES>
esto limite : numerus 10;
esto i : numerus 1;
esto robot : novus Robot("Trilingua");

MAIOR>
>> "Hello from Pig Latin!";
robot.saludar();
dum (i <= limite) {
    >> "fib(" >> i >> ") = " >> fibonacci(i);
    i++;
} finis;
FINIS;
```

`mate.y`

```
%funciones
definir fibonacci(entero n) -> entero:
    si (n < 2) entonces
        retornar n
    retornar fibonacci(n - 1) + fibonacci(n - 2)
```

`clases/Robot.z`

```
public class Robot {
    private String nombre;

    public Robot(String nombre) {
        this.nombre = nombre;
    }

    public void saludar() {
        print("A Zetarian object says hi, ");
        println(this.nombre);
    }
}
```

## Built with

- **Backend:** Java 21, Spring Boot, ANTLR4, RISC-V binutils, QEMU, Docker
- **Frontend:** React, Vite, Material UI

## Run it locally

On Debian or Ubuntu:

```bash
sudo apt install openjdk-21-jdk binutils-riscv64-linux-gnu qemu-user
cd backend && ./mvnw spring-boot:run      # http://localhost:8080
cd frontend && npm install && npm run dev # http://localhost:5173
```

Built for the Compilers 2 course at USAC CUNOC.
