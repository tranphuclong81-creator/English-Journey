cd /tmp/kho
for c in "t2.py" "t3.py 1280x820 d" "p2.py" "t4.py" "t5.py"; do n=$(echo $c | cut -d. -f1); echo "== $c $(date +%T)"; timeout 500 python3 $c 2>&1 | grep -v "agent-proxy\|fonts.g\|Allowed\|If a host\|Use the" | cut -c1-700 | tail -30; done > /tmp/kho/all.log 2>&1; echo HET >> /tmp/kho/all.log
