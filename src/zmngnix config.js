server {
    listen 80;
    server_name ziflis.mfl.gov.zm;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl;
    server_name ziflis.mfl.gov.zm;

    ssl_certificate /etc/letsencrypt/live/ziflis.mfl.gov.zm/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/ziflis.mfl.gov.zm/privkey.pem;
    include /etc/letsencrypt/options-ssl-nginx.conf;
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem;

    # BACKEND API ROUTES - MUST COME BEFORE LOCATION /
    location ~ ^/(user|vacineproduction|animalhealth|aquaticanimalhealth|livestockpopulation|stockingandrestocking|milkproduction|livestocknutrition|probypro|climatechange|researchconducted|infrastructure|extensionandadvisory|feedproductionreport|capitalprojects|transport|staffing|humannutrition|retailmarketdata|aquaculturedata|hatcheryinfo|capturefishr|coment|kapentacatch|appr|apl) {
        proxy_pass http://127.0.0.1:4000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # FRONTEND - everything else
    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_redirect off;
    }
}