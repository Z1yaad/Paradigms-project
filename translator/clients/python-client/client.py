import requests
from requests.auth import HTTPBasicAuth

text = "Hello world"
url = "http://localhost:8080/api/translate"
response = requests.get(url, params={"text": text}, auth=HTTPBasicAuth("admin", "password"))

print(response.json())
