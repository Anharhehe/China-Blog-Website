from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from bs4 import BeautifulSoup
import json
import time

# Set up Selenium
service = Service('path/to/chromedriver')  # Update this path
options = webdriver.ChromeOptions()
options.add_argument('--headless')  # Run in background
driver = webdriver.Chrome(service=service, options=options)

# Load the page and wait for JS to execute
driver.get('https://apply.china-admissions.com/universities/')
time.sleep(5)  # Wait for JS to load content

# Parse page source
soup = BeautifulSoup(driver.page_source, 'html.parser')
driver.quit()

# Extract university cards
university_cards = soup.find_all('div', class_='MuiCardContent-root')

universities = []
for card in university_cards:
    name_tag = card.find('p')  # university name
    name = name_tag.text.strip() if name_tag else 'N/A'

    universities.append({
        'name': name
    })

# Save to JSON
with open('universities.json', 'w', encoding='utf-8') as f:
    json.dump(universities, f, ensure_ascii=False, indent=2)

print("Saved:", len(universities), "universities.")
