# Go Best Practices

## Error Handling
Always handle errors explicitly. Never ignore error returns.

BAD:
result, _ := doSomething()

GOOD:
result, err := doSomething()
if err != nil {
    return fmt.Errorf("doSomething failed: %w", err)
}

## Use defer for Cleanup
Use defer for resource cleanup to ensure it always runs.

func readFile(path string) error {
    f, err := os.Open(path)
    if err != nil {
        return err
    }
    defer f.Close()
    // process file
    return nil
}

## Goroutine Leaks
Always ensure goroutines can exit. Use context for cancellation.

## Interface Design
Keep interfaces small. Prefer many small interfaces over large ones.

type Reader interface {
    Read(p []byte) (n int, err error)
}

## Package Naming
Use short, lowercase package names. Avoid underscores.

## Avoid Global State
Use dependency injection instead of global variables.

## Struct Embedding
Use struct embedding for composition, not inheritance.

## Slices vs Arrays
Prefer slices over arrays for flexibility.

## Context Propagation
Always pass context as the first parameter to functions that do I/O.

func fetchUser(ctx context.Context, id string) (*User, error) {
    // use ctx for cancellation
}
