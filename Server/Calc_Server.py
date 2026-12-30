import os


class Calculator(object):

  @staticmethod
  def Add(n1: int, n2: int) -> int:
    return n1+n2

  @staticmethod
  def Substract(n1: int, n2: int) -> int:
    return n1-n2

  @staticmethod
  def Multiply(n1: int, n2: int) -> int:
    return n1*n2

  @staticmethod
  def Divide(n1: int, n2: int) -> float:
    return n1/n2


if __name__ == '__main__':
  os.execvp("gg", [
    "gg", "--modules", os.path.abspath(__file__), "--runtime", "python",
    "--types", "Calc_Server.Calculator",
    "--port", "50050", "--httpPort", "50060", "--tcpPort", "50070",
  ])
