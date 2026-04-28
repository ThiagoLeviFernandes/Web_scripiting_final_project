# Raspberry Pi Setup Guide

## Goal

Serve a JSON file at:

http://<your-pi-ip>/api/data.json

---

## Option 1 — Simple Python Server (Recommended)

### Step 1: Create folder structure

project/
api/
data.json

---

### Step 2: Navigate to project folder

cd project

---

### Step 3: Start server

python3 -m http.server 8000

---

### Step 4: Test in browser

http://<your-pi-ip>:8000/api/data.json

If JSON appears, the API is working.

---

## Option 2 — Nginx (Alternative)

### Step 1: Install nginx

sudo apt update
sudo apt install nginx

---

### Step 2: Add API folder

sudo mkdir -p /var/www/html/api
sudo nano /var/www/html/api/data.json

Paste your JSON data.

---

### Step 3: Restart nginx

sudo systemctl restart nginx

---

### Step 4: Test API

http://<your-pi-ip>/api/data.json

---

## Troubleshooting

* Make sure Pi and computer are on the same network
* Verify the correct IP address
* Ensure the server is running
* Check for typos in file paths

---

## Final Check

Your front-end should successfully fetch:

fetch('/api/data.json')

If this works, your setup is complete.
