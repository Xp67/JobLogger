# JobLogger

JobLogger is a simple web application designed to help you track your daily tasks and automatically send a report via email at the end of the day or at scheduled intervals.

## Features

- **Daily Tasks Log**: Quickly log what you have done with timestamp tracking.
- **Checklist**: Keep a daily routine checklist for recurring tasks.
- **Saved Jobs**: Manage categorised, reusable tasks using groups to avoid writing the same descriptions repeatedly.
- **Cron Jobs**: Setup cron routines to auto-send summary emails with your logged work.
- **History Archive**: All sent reports are archived locally and can be viewed anytime.
- **Settings GUI**: Modify the SMTP configuration and notification settings directly from the frontend.

## Installation & Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/Xp67/JobLogger.git
   cd JobLogger
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Setup environment variables:
   Copy `.env.example` to `.env` and fill in your SMTP details.
   ```bash
   cp .env.example .env
   ```

4. Run the server:
   ```bash
   npm start
   ```

5. Access the app:
   Open your browser and navigate to `http://localhost:3000` (or the port specified in your `.env` file).

## Run with Docker (Optional)

Alternatively, you can run the app using Docker Compose:

```bash
docker-compose up -d
```
The app will be accessible at `http://localhost:4000` (as defined in `docker-compose.yml`).
There is also a convenient `DailyLogger.bat` script included for Windows users that handles the Docker startup internally.

## Security Disclaimer
This application is designed to run **locally** (on a personal network or a localhost environment) as a productivity tool. It does not include authentication. Therefore, if you expose this port to the public internet, anyone could submit tasks or view your history.

## License
MIT License
