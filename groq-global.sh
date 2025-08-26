echo "node /data/data/com.termux/files/usr/etc/ai/.groq.js \$@" > /data/data/com.termux/files/usr/bin/groq && chmod +x /data/data/com.termux/files/usr/bin/groq
echo "while ! node /data/data/com.termux/files/usr/etc/ai/.groq.js \$@; do echo -ne '\rloading...'; sleep 0.5; done && echo -e '\033[1;94m\$(node /data/data/com.termux/files/usr/etc/ai/.groq.js \$@)\033[0m'" > /data/data/com.termux/files/usr/bin/groq
clear
echo "You can use your AI asskstant like 'groq <argument>' anywhere globally"
