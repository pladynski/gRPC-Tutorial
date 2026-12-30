## Graftcode version

This fork of [janakiramm/gRPC-Tutorial](https://github.com/janakiramm/gRPC-Tutorial) replaces gRPC between the calculator service and its Python and Node.js clients with [Graftcode](https://www.graftcode.com).

The calculator still runs in its own process on port 50050, now hosted by Graftcode Gateway (`gg`). Each client runs as a separate process and calls that service over `ws://localhost:50050/ws` using a generated graft.

### What changed

- `Server/Calc_Server.py`: the gRPC servicer was replaced in place by typed static methods of `Calculator`: `Add`, `Substract`, `Multiply` and `Divide`. Running `python Calc_Server.py` starts `gg`.
- `Client/Python/Calc_Client.py`: uses the generated package `graft-pypi-calculator-service-hashid-cbf8bk==1.0.0`.
- `Client/Node/Calc_Client.js`: uses the generated package `@graft/pypi-calculator-service_cbf8bk@1.0.0`. Both clients accept the optional `CALCULATOR_HOST` environment variable.
- The Protocol Buffer definitions, generated stubs and stub-generation script were removed. `setup.sh` installs the Graftcode dependencies.

### Measured diff

`git diff --numstat 03c0228..4c107dd` (conversion only, excluding this README section):

| File | Added | Removed |
|---|---:|---:|
| `.gitignore` | 6 | 0 |
| `Client/Node/Calc.proto` | 0 | 55 |
| `Client/Node/Calc_Client.js` | 36 | 19 |
| `Client/Node/package.json` | 1 | 1 |
| `Client/Python/Calc_Client.py` | 14 | 12 |
| `Client/Python/Calc_pb2.py` | 0 | 528 |
| `Client/Python/__pycache__/Calc_pb2.cpython-35.pyc` | binary | binary |
| `Client/Python/requirements.txt` | 2 | 0 |
| `Proto/Calc.proto` | 0 | 55 |
| `Proto/Calc_pb2.py` | 0 | 528 |
| `Proto/Gen_Stub.sh` | 0 | 4 |
| `Server/Calc_Server.py` | 19 | 29 |
| `Server/Calc_pb2.py` | 0 | 528 |
| `Server/__pycache__/Calc_pb2.cpython-35.pyc` | binary | binary |
| `Server/pyproject.toml` | 4 | 0 |
| `setup.sh` | 7 | 3 |
| **Total** | **89** | **1762** |

- Client glue (both client scripts): 31 lines removed, 50 added.
- Producer (`Server/Calc_Server.py`): 29 lines removed, 19 added.
- Most removed lines are generated Protocol Buffer code and its copies: the three `Calc_pb2.py` files account for 1,584 removed lines.
- `git diff --shortstat 03c0228..4c107dd`: `16 files changed, 89 insertions(+), 1762 deletions(-)`. No lockfiles were changed.

### How to run locally

Requires Python 3.10 or newer, Node.js 18 or newer, and Graftcode Gateway [`gg`](https://docs.graftcode.com/quick-start/expose-backend/python) 1.5.1 on your `PATH`. Start from the repository root.

```bash
# Terminal 1: calculator service on port 50050
python3 -m venv venv
. venv/bin/activate
cd Server
python Calc_Server.py
```

`gg` prints the installation command for the generated Python graft. Copy its `--extra-index-url`; this URL changes every time the gateway starts.

```bash
# Terminal 2: run both clients
. venv/bin/activate
pip install --extra-index-url <index-url-printed-by-gg> -r Client/Python/requirements.txt
(cd Client/Node && npm install --no-package-lock)

(cd Client/Python && python Calc_Client.py)
(cd Client/Node && node Calc_Client.js)
```

The Python client prints `30`, `10`, `200`, `2.0`. The Node.js client prints `2`, `200`, `10`, `30`. The Graftcode runtime also prints configuration messages.

If `gg` cannot find your Python runtime, set `HYPERTUBE_PYTHON_RUNTIME_PATH` to the Python shared library (for example `libpython3.10.so`) and set `PYTHONPATH` to the virtual environment's `site-packages`. With a uv-managed Python, the tested setup also set `PYTHONHOME` to that Python installation and included the `Server` directory in `PYTHONPATH`.

The Node.js client reuses one connection for all four calls. After the calls finish, it marks the idle connection as inactive for the event loop so the process ends without calling `process.exit()`.

Verification: both clients returned the same results as the original gRPC service. With the service stopped, both clients exited with an error; after restarting it, both returned the original results again. The original repository contains no automated tests.

Graftcode is free to use without an account; only the Enterprise offering is paid.

Links: [Graftcode](https://www.graftcode.com) · [Documentation](https://docs.graftcode.com) · [Expose a Python backend](https://docs.graftcode.com/quick-start/expose-backend/python) · [Compare Graftcode with other approaches](https://www.graftcode.com/compare)

---

# gRPC Tutorial

For a detailed walkthrough, please read the tutorial at [The New Stack](http://thenewstack.io/grpc-lean-mean-communication-protocol-microservices)

* Clone this repo and run the following command to setup and configure gRPC

```
git clone https://github.com/janakiramm/gRPC-Tutorial

````

* Install gRPC Tools for Python and Node.js

```
sh ./setup.sh

````

* Generate the Stub from .Proto file in the Proto directory and copy it to the Server and Client directories

```
sh ./Gen_Stub.sh

````


* Run the Calculator service available in the Server directory

```
python Calc_Server.py

````

* Run the Python Calculator client available in the Client/Python directory

```
python Calc_Client.py

````

* Run the Node.js Calculator client available in the Client/Node directory

```
node Calc_Client.js

````
