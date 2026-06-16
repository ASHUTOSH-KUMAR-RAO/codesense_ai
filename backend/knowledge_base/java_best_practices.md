# Java Best Practices

## Follow SOLID Principles
- Single Responsibility Principle
- Open/Closed Principle
- Liskov Substitution Principle
- Interface Segregation Principle
- Dependency Inversion Principle

## Use StringBuilder for String Concatenation
Use StringBuilder instead of + operator in loops.

BAD:
String result = "";
for (String s : strings) {
    result += s;
}

GOOD:
StringBuilder sb = new StringBuilder();
for (String s : strings) {
    sb.append(s);
}
String result = sb.toString();

## Always Close Resources
Use try-with-resources for AutoCloseable resources.

GOOD:
try (BufferedReader br = new BufferedReader(new FileReader(file))) {
    return br.readLine();
}

## Proper Exception Handling
Catch specific exceptions, not generic Exception.
Never swallow exceptions silently.

## Use Optional
Use Optional instead of returning null.

public Optional<User> findUser(String id) {
    return Optional.ofNullable(userMap.get(id));
}

## Immutability
Prefer immutable objects. Use final keyword liberally.

## Null Checks
Always check for null before dereferencing objects.
Use Objects.requireNonNull() for parameter validation.
