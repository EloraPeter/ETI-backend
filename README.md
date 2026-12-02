# ETI Backend

Node.js and Express API for Elora Tech Institute. The repository includes PostgreSQL schema files, authentication integrations, payment handling, email support, and upload routes.

## Requirements

- Node.js and npm
- PostgreSQL
- Provider credentials for any OAuth, email, and payment integrations you enable

## Local setup

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env` and fill in values from your own providers. Never commit `.env` or OAuth client files.
3. Review the SQL schema files before applying them to a local PostgreSQL database.
4. Start the API with `npm run dev` for development or `npm start` for the regular start command.

## Repository map

- `index.js` — API entry point
- `routes/` and `middleware/` — request handling and shared middleware
- `db.js` — database connection
- `eti-schema.sql`, `eti-schema2.sql` — database schema snapshots
- `uploads/` — runtime upload directory

## Security

Credentials and OAuth client configuration that were previously tracked are removed from the current branch by the accompanying change. Treat every credential that was ever committed as compromised: revoke or rotate it with its provider, then update your local deployment environment. Removing a file from the latest revision does not erase it from Git history.

## Checks

Run `npm test` to check API script syntax, ensure the checked-in environment template contains no secret values, and verify the OAuth client file stays out of the current source tree. GitHub Actions runs the same checks on pull requests.
