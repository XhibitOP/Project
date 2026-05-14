import os

with open(r'd:\majorproject\index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# find <style> and </style>
start_style = content.find('<style>') + 7
end_style = content.find('</style>')
css = content[start_style:end_style].strip()

# find <script> and </script>
start_script = content.find('<script>') + 8
end_script = content.rfind('</script>')
js = content[start_script:end_script].strip()

# Create new index.html with links
new_html = content[:start_style-7] + '\n<link rel="stylesheet" href="style.css">\n' + content[end_style+8:start_script-8] + '\n<script src="app.js"></script>\n' + content[end_script+9:]

with open(r'd:\majorproject\style.css', 'w', encoding='utf-8') as f:
    f.write(css)

with open(r'd:\majorproject\app.js', 'w', encoding='utf-8') as f:
    f.write(js)

with open(r'd:\majorproject\index.html', 'w', encoding='utf-8') as f:
    f.write(new_html)

print("Split completed.")
