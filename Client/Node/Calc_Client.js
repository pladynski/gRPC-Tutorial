var { GraftConfig } = require('@graft/pypi-calculator-service_cbf8bk');
var Calculator = require('@graft/pypi-calculator-service_cbf8bk').calcServer.Calculator;
var { Socket } = require('net');

var params={n1:20, n2:10};
var sockets=[];

// Record the sockets created by this client so that the idle keep-alive
// connection does not prevent the command-line client from ending.
var originalConnect = Socket.prototype.connect;
Socket.prototype.connect = function() {
  sockets.push(this);
  return originalConnect.apply(this, arguments);
};

async function main() {
  GraftConfig.host = process.env.CALCULATOR_HOST || 'ws://localhost:50050/ws';
  GraftConfig.stateless = true;

  await Calculator.divide(params.n1, params.n2).then(function(response) {
    console.log(response);
  });

  await Calculator.multiply(params.n1, params.n2).then(function(response) {
    console.log(response);
  });

  await Calculator.substract(params.n1, params.n2).then(function(response) {
    console.log(response);
  });

  await Calculator.add(params.n1, params.n2).then(function(response) {
    console.log(response);
  });

}

main().catch(function(err) {
  console.error(err);
  process.exitCode = 1;
}).finally(function() {
  Socket.prototype.connect = originalConnect;
  var port = Number(new URL(GraftConfig.host).port);
  for (var socket of sockets) {
    if (socket.remotePort === port) socket.unref();
  }
});
