from __future__ import print_function

import os

from graft_pypi_calculator_service_cbf8bk import GraftConfig
from graft_pypi_calculator_service_cbf8bk.calc_server import Calculator

GraftConfig.host = os.environ.get('CALCULATOR_HOST', 'ws://localhost:50050/ws')
GraftConfig.stateless = True

def run():
  response = Calculator.add(n1=20,n2=10)
  print(response)
  response = Calculator.substract(n1=20,n2=10)
  print(response)
  response = Calculator.multiply(n1=20,n2=10)
  print(response)
  response = Calculator.divide(n1=20,n2=10)
  print(response)

if __name__ == '__main__':
  run()
