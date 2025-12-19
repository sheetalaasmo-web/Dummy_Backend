# Berry Casino - Backend

## सेटअप निर्देश

1.  **निर्भरताएँ स्थापित करें:**
    ```bash
    npm install
    ```

2.  **पर्यावरण चर सेट करें:**
    `.env.example` को `.env` पर कॉपी करें और अपनी MongoDB URI और JWT सीक्रेट भरें।

3.  **विकास सर्वर चलाएँ:**
    ```bash
    npm run dev
    ```
    सर्वर `http://localhost:5000` पर चलेगा।

4.  **उत्पादन सर्वर चलाएँ:**
    ```bash
    npm start
    ```

## API एंडपॉइंट्स

-   **Auth**: `/api/auth/login`
-   **Users**: `/api/users` (GET, POST), `/api/users/:id` (PUT, DELETE)
-   **Modules**: `/api/module1`, `/api/module2`, `/api/module3`