python -m pip install virtualenv
virtualenv venv
source venv/bin/activate
python -m pip install --upgrade pip

python -m pip install 'websockets>=12'
if [ -n "$GRAFT_INDEX_URL" ]; then
  python -m pip install --extra-index-url "$GRAFT_INDEX_URL" -r Client/Python/requirements.txt
else
  echo "Start Server/Calc_Server.py, then set GRAFT_INDEX_URL to the PyPI index URL printed by gg and install Client/Python/requirements.txt"
fi

cd Client/Node && npm install --no-package-lock
