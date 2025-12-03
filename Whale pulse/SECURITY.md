# Security Policy

## Supported Versions

We currently support the following versions with security updates:

| Version | Supported          |
| ------- | ------------------ |
| 0.1.x   | :white_check_mark: |

## Reporting a Vulnerability

If you discover a security vulnerability, please do **NOT** create a public GitHub issue. Instead, please email security@truestack.io with:

- Description of the vulnerability
- Steps to reproduce
- Potential impact
- Suggested fix (if you have one)

We will respond within 48 hours and work with you to resolve the issue.

## Security Best Practices

### For Users

- Never share your private keys
- Use read-only wallet connections
- Verify API endpoints before connecting
- Keep your dependencies updated

### For Developers

- All wallet operations are read-only
- No private keys are stored
- API keys are encrypted at rest
- Rate limiting is enforced
- Input validation on all endpoints
- Regular security audits

## Security Features

- ✅ Read-only wallet access
- ✅ Encrypted API keys
- ✅ Rate limiting
- ✅ Input validation
- ✅ CORS protection
- ✅ HTTPS enforcement (production)

## Known Limitations

This is a framework repository. Security features are planned but not yet fully implemented. See [ROADMAP.md](docs/ROADMAP.md) for implementation status.

