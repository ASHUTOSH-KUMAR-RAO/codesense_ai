# Rust Best Practices

## Ownership and Borrowing
Understand ownership rules to avoid common pitfalls.
Prefer borrowing (&T) over moving when you don't need ownership.

## Error Handling with Result
Use Result<T, E> for operations that can fail.

BAD:
fn divide(a: f64, b: f64) -> f64 {
    a / b  // panics on divide by zero
}

GOOD:
fn divide(a: f64, b: f64) -> Result<f64, String> {
    if b == 0.0 {
        Err("Division by zero".to_string())
    } else {
        Ok(a / b)
    }
}

## Use the ? Operator
Use ? for clean error propagation.

fn read_config() -> Result<Config, io::Error> {
    let contents = fs::read_to_string("config.toml")?;
    // parse contents
    Ok(config)
}

## Avoid Unwrap in Production Code
Never use .unwrap() or .expect() in production code paths.

## Use Clippy
Run cargo clippy regularly to catch common mistakes.

## Prefer Iterators
Use iterator methods instead of explicit loops.

BAD:
let mut result = Vec::new();
for item in items {
    if item > 0 {
        result.push(item * 2);
    }
}

GOOD:
let result: Vec<_> = items.iter()
    .filter(|&&x| x > 0)
    .map(|&x| x * 2)
    .collect();

## Documentation
Document all public APIs with /// doc comments.

## Testing
Write unit tests in the same file using #[cfg(test)].
