# Test

Run the test suite with coverage. Gate on 80% line coverage.

```bash
npx jest --coverage --coverageReporters=text-summary 2>&1
```

Report:
- Tests passed / failed / skipped counts
- Line coverage percentage
- Pass if: all tests pass AND line coverage >= 80%
- Fail if: any test fails OR line coverage < 80%
