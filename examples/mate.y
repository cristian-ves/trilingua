%funciones
definir fibonacci(entero n) -> entero:
    si (n < 2) entonces
        retornar n
    retornar fibonacci(n - 1) + fibonacci(n - 2)
