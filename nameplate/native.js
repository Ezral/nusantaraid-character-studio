var o = Object.defineProperty;
var n1 = (n, r, e) => r in n ? o(n, r, { enumerable: !0, configurable: !0, writable: !0, value: e }) : n[r] = e;
var A = (n, r, e) => n1(n, typeof r != "symbol" ? r + "" : r, e);
const D = {};
if (!G)
  var G = 1e-6;
if (!N)
  var N = typeof Float32Array < "u" ? Float32Array : Array;
if (!$)
  var $ = Math.random;
var R = {};
R.setMatrixArrayType = function(n) {
  N = n;
};
typeof D < "u" && (D.glMatrix = R);
var S = {};
S.create = function() {
  var n = new N(2);
  return n[0] = 0, n[1] = 0, n;
};
S.clone = function(n) {
  var r = new N(2);
  return r[0] = n[0], r[1] = n[1], r;
};
S.fromValues = function(n, r) {
  var e = new N(2);
  return e[0] = n, e[1] = r, e;
};
S.copy = function(n, r) {
  return n[0] = r[0], n[1] = r[1], n;
};
S.set = function(n, r, e) {
  return n[0] = r, n[1] = e, n;
};
S.add = function(n, r, e) {
  return n[0] = r[0] + e[0], n[1] = r[1] + e[1], n;
};
S.subtract = function(n, r, e) {
  return n[0] = r[0] - e[0], n[1] = r[1] - e[1], n;
};
S.sub = S.subtract;
S.multiply = function(n, r, e) {
  return n[0] = r[0] * e[0], n[1] = r[1] * e[1], n;
};
S.mul = S.multiply;
S.divide = function(n, r, e) {
  return n[0] = r[0] / e[0], n[1] = r[1] / e[1], n;
};
S.div = S.divide;
S.min = function(n, r, e) {
  return n[0] = Math.min(r[0], e[0]), n[1] = Math.min(r[1], e[1]), n;
};
S.max = function(n, r, e) {
  return n[0] = Math.max(r[0], e[0]), n[1] = Math.max(r[1], e[1]), n;
};
S.scale = function(n, r, e) {
  return n[0] = r[0] * e, n[1] = r[1] * e, n;
};
S.scaleAndAdd = function(n, r, e, i) {
  return n[0] = r[0] + e[0] * i, n[1] = r[1] + e[1] * i, n;
};
S.distance = function(n, r) {
  var e = r[0] - n[0], i = r[1] - n[1];
  return Math.sqrt(e * e + i * i);
};
S.dist = S.distance;
S.squaredDistance = function(n, r) {
  var e = r[0] - n[0], i = r[1] - n[1];
  return e * e + i * i;
};
S.sqrDist = S.squaredDistance;
S.length = function(n) {
  var r = n[0], e = n[1];
  return Math.sqrt(r * r + e * e);
};
S.len = S.length;
S.squaredLength = function(n) {
  var r = n[0], e = n[1];
  return r * r + e * e;
};
S.sqrLen = S.squaredLength;
S.negate = function(n, r) {
  return n[0] = -r[0], n[1] = -r[1], n;
};
S.normalize = function(n, r) {
  var e = r[0], i = r[1], c = e * e + i * i;
  return c > 0 && (c = 1 / Math.sqrt(c), n[0] = r[0] * c, n[1] = r[1] * c), n;
};
S.dot = function(n, r) {
  return n[0] * r[0] + n[1] * r[1];
};
S.cross = function(n, r, e) {
  var i = r[0] * e[1] - r[1] * e[0];
  return n[0] = n[1] = 0, n[2] = i, n;
};
S.lerp = function(n, r, e, i) {
  var c = r[0], s = r[1];
  return n[0] = c + i * (e[0] - c), n[1] = s + i * (e[1] - s), n;
};
S.random = function(n, r) {
  r = r || 1;
  var e = $() * 2 * Math.PI;
  return n[0] = Math.cos(e) * r, n[1] = Math.sin(e) * r, n;
};
S.transformMat2 = function(n, r, e) {
  var i = r[0], c = r[1];
  return n[0] = e[0] * i + e[2] * c, n[1] = e[1] * i + e[3] * c, n;
};
S.transformMat2d = function(n, r, e) {
  var i = r[0], c = r[1];
  return n[0] = e[0] * i + e[2] * c + e[4], n[1] = e[1] * i + e[3] * c + e[5], n;
};
S.transformMat3 = function(n, r, e) {
  var i = r[0], c = r[1];
  return n[0] = e[0] * i + e[3] * c + e[6], n[1] = e[1] * i + e[4] * c + e[7], n;
};
S.transformMat4 = function(n, r, e) {
  var i = r[0], c = r[1];
  return n[0] = e[0] * i + e[4] * c + e[12], n[1] = e[1] * i + e[5] * c + e[13], n;
};
S.forEach = (function() {
  var n = S.create();
  return function(r, e, i, c, s, f) {
    var l, h;
    for (e || (e = 2), i || (i = 0), c ? h = Math.min(c * e + i, r.length) : h = r.length, l = i; l < h; l += e)
      n[0] = r[l], n[1] = r[l + 1], s(n, n, f), r[l] = n[0], r[l + 1] = n[1];
    return r;
  };
})();
S.str = function(n) {
  return "vec2(" + n[0] + ", " + n[1] + ")";
};
typeof D < "u" && (D.vec2 = S);
var w = {};
w.create = function() {
  var n = new N(3);
  return n[0] = 0, n[1] = 0, n[2] = 0, n;
};
w.clone = function(n) {
  var r = new N(3);
  return r[0] = n[0], r[1] = n[1], r[2] = n[2], r;
};
w.fromValues = function(n, r, e) {
  var i = new N(3);
  return i[0] = n, i[1] = r, i[2] = e, i;
};
w.copy = function(n, r) {
  return n[0] = r[0], n[1] = r[1], n[2] = r[2], n;
};
w.set = function(n, r, e, i) {
  return n[0] = r, n[1] = e, n[2] = i, n;
};
w.add = function(n, r, e) {
  return n[0] = r[0] + e[0], n[1] = r[1] + e[1], n[2] = r[2] + e[2], n;
};
w.subtract = function(n, r, e) {
  return n[0] = r[0] - e[0], n[1] = r[1] - e[1], n[2] = r[2] - e[2], n;
};
w.sub = w.subtract;
w.multiply = function(n, r, e) {
  return n[0] = r[0] * e[0], n[1] = r[1] * e[1], n[2] = r[2] * e[2], n;
};
w.mul = w.multiply;
w.divide = function(n, r, e) {
  return n[0] = r[0] / e[0], n[1] = r[1] / e[1], n[2] = r[2] / e[2], n;
};
w.div = w.divide;
w.min = function(n, r, e) {
  return n[0] = Math.min(r[0], e[0]), n[1] = Math.min(r[1], e[1]), n[2] = Math.min(r[2], e[2]), n;
};
w.max = function(n, r, e) {
  return n[0] = Math.max(r[0], e[0]), n[1] = Math.max(r[1], e[1]), n[2] = Math.max(r[2], e[2]), n;
};
w.scale = function(n, r, e) {
  return n[0] = r[0] * e, n[1] = r[1] * e, n[2] = r[2] * e, n;
};
w.scaleAndAdd = function(n, r, e, i) {
  return n[0] = r[0] + e[0] * i, n[1] = r[1] + e[1] * i, n[2] = r[2] + e[2] * i, n;
};
w.distance = function(n, r) {
  var e = r[0] - n[0], i = r[1] - n[1], c = r[2] - n[2];
  return Math.sqrt(e * e + i * i + c * c);
};
w.dist = w.distance;
w.squaredDistance = function(n, r) {
  var e = r[0] - n[0], i = r[1] - n[1], c = r[2] - n[2];
  return e * e + i * i + c * c;
};
w.sqrDist = w.squaredDistance;
w.length = function(n) {
  var r = n[0], e = n[1], i = n[2];
  return Math.sqrt(r * r + e * e + i * i);
};
w.len = w.length;
w.squaredLength = function(n) {
  var r = n[0], e = n[1], i = n[2];
  return r * r + e * e + i * i;
};
w.sqrLen = w.squaredLength;
w.negate = function(n, r) {
  return n[0] = -r[0], n[1] = -r[1], n[2] = -r[2], n;
};
w.normalize = function(n, r) {
  var e = r[0], i = r[1], c = r[2], s = e * e + i * i + c * c;
  return s > 0 && (s = 1 / Math.sqrt(s), n[0] = r[0] * s, n[1] = r[1] * s, n[2] = r[2] * s), n;
};
w.dot = function(n, r) {
  return n[0] * r[0] + n[1] * r[1] + n[2] * r[2];
};
w.cross = function(n, r, e) {
  var i = r[0], c = r[1], s = r[2], f = e[0], l = e[1], h = e[2];
  return n[0] = c * h - s * l, n[1] = s * f - i * h, n[2] = i * l - c * f, n;
};
w.lerp = function(n, r, e, i) {
  var c = r[0], s = r[1], f = r[2];
  return n[0] = c + i * (e[0] - c), n[1] = s + i * (e[1] - s), n[2] = f + i * (e[2] - f), n;
};
w.random = function(n, r) {
  r = r || 1;
  var e = $() * 2 * Math.PI, i = $() * 2 - 1, c = Math.sqrt(1 - i * i) * r;
  return n[0] = Math.cos(e) * c, n[1] = Math.sin(e) * c, n[2] = i * r, n;
};
w.transformMat4 = function(n, r, e) {
  var i = r[0], c = r[1], s = r[2];
  return n[0] = e[0] * i + e[4] * c + e[8] * s + e[12], n[1] = e[1] * i + e[5] * c + e[9] * s + e[13], n[2] = e[2] * i + e[6] * c + e[10] * s + e[14], n;
};
w.transformMat3 = function(n, r, e) {
  var i = r[0], c = r[1], s = r[2];
  return n[0] = i * e[0] + c * e[3] + s * e[6], n[1] = i * e[1] + c * e[4] + s * e[7], n[2] = i * e[2] + c * e[5] + s * e[8], n;
};
w.transformQuat = function(n, r, e) {
  var i = r[0], c = r[1], s = r[2], f = e[0], l = e[1], h = e[2], t = e[3], a = t * i + l * s - h * c, d = t * c + h * i - f * s, v = t * s + f * c - l * i, y = -f * i - l * c - h * s;
  return n[0] = a * t + y * -f + d * -h - v * -l, n[1] = d * t + y * -l + v * -f - a * -h, n[2] = v * t + y * -h + a * -l - d * -f, n;
};
w.forEach = (function() {
  var n = w.create();
  return function(r, e, i, c, s, f) {
    var l, h;
    for (e || (e = 3), i || (i = 0), c ? h = Math.min(c * e + i, r.length) : h = r.length, l = i; l < h; l += e)
      n[0] = r[l], n[1] = r[l + 1], n[2] = r[l + 2], s(n, n, f), r[l] = n[0], r[l + 1] = n[1], r[l + 2] = n[2];
    return r;
  };
})();
w.str = function(n) {
  return "vec3(" + n[0] + ", " + n[1] + ", " + n[2] + ")";
};
typeof D < "u" && (D.vec3 = w);
var M = {};
M.create = function() {
  var n = new N(4);
  return n[0] = 0, n[1] = 0, n[2] = 0, n[3] = 0, n;
};
M.clone = function(n) {
  var r = new N(4);
  return r[0] = n[0], r[1] = n[1], r[2] = n[2], r[3] = n[3], r;
};
M.fromValues = function(n, r, e, i) {
  var c = new N(4);
  return c[0] = n, c[1] = r, c[2] = e, c[3] = i, c;
};
M.copy = function(n, r) {
  return n[0] = r[0], n[1] = r[1], n[2] = r[2], n[3] = r[3], n;
};
M.set = function(n, r, e, i, c) {
  return n[0] = r, n[1] = e, n[2] = i, n[3] = c, n;
};
M.add = function(n, r, e) {
  return n[0] = r[0] + e[0], n[1] = r[1] + e[1], n[2] = r[2] + e[2], n[3] = r[3] + e[3], n;
};
M.subtract = function(n, r, e) {
  return n[0] = r[0] - e[0], n[1] = r[1] - e[1], n[2] = r[2] - e[2], n[3] = r[3] - e[3], n;
};
M.sub = M.subtract;
M.multiply = function(n, r, e) {
  return n[0] = r[0] * e[0], n[1] = r[1] * e[1], n[2] = r[2] * e[2], n[3] = r[3] * e[3], n;
};
M.mul = M.multiply;
M.divide = function(n, r, e) {
  return n[0] = r[0] / e[0], n[1] = r[1] / e[1], n[2] = r[2] / e[2], n[3] = r[3] / e[3], n;
};
M.div = M.divide;
M.min = function(n, r, e) {
  return n[0] = Math.min(r[0], e[0]), n[1] = Math.min(r[1], e[1]), n[2] = Math.min(r[2], e[2]), n[3] = Math.min(r[3], e[3]), n;
};
M.max = function(n, r, e) {
  return n[0] = Math.max(r[0], e[0]), n[1] = Math.max(r[1], e[1]), n[2] = Math.max(r[2], e[2]), n[3] = Math.max(r[3], e[3]), n;
};
M.scale = function(n, r, e) {
  return n[0] = r[0] * e, n[1] = r[1] * e, n[2] = r[2] * e, n[3] = r[3] * e, n;
};
M.scaleAndAdd = function(n, r, e, i) {
  return n[0] = r[0] + e[0] * i, n[1] = r[1] + e[1] * i, n[2] = r[2] + e[2] * i, n[3] = r[3] + e[3] * i, n;
};
M.distance = function(n, r) {
  var e = r[0] - n[0], i = r[1] - n[1], c = r[2] - n[2], s = r[3] - n[3];
  return Math.sqrt(e * e + i * i + c * c + s * s);
};
M.dist = M.distance;
M.squaredDistance = function(n, r) {
  var e = r[0] - n[0], i = r[1] - n[1], c = r[2] - n[2], s = r[3] - n[3];
  return e * e + i * i + c * c + s * s;
};
M.sqrDist = M.squaredDistance;
M.length = function(n) {
  var r = n[0], e = n[1], i = n[2], c = n[3];
  return Math.sqrt(r * r + e * e + i * i + c * c);
};
M.len = M.length;
M.squaredLength = function(n) {
  var r = n[0], e = n[1], i = n[2], c = n[3];
  return r * r + e * e + i * i + c * c;
};
M.sqrLen = M.squaredLength;
M.negate = function(n, r) {
  return n[0] = -r[0], n[1] = -r[1], n[2] = -r[2], n[3] = -r[3], n;
};
M.normalize = function(n, r) {
  var e = r[0], i = r[1], c = r[2], s = r[3], f = e * e + i * i + c * c + s * s;
  return f > 0 && (f = 1 / Math.sqrt(f), n[0] = r[0] * f, n[1] = r[1] * f, n[2] = r[2] * f, n[3] = r[3] * f), n;
};
M.dot = function(n, r) {
  return n[0] * r[0] + n[1] * r[1] + n[2] * r[2] + n[3] * r[3];
};
M.lerp = function(n, r, e, i) {
  var c = r[0], s = r[1], f = r[2], l = r[3];
  return n[0] = c + i * (e[0] - c), n[1] = s + i * (e[1] - s), n[2] = f + i * (e[2] - f), n[3] = l + i * (e[3] - l), n;
};
M.random = function(n, r) {
  return r = r || 1, n[0] = $(), n[1] = $(), n[2] = $(), n[3] = $(), M.normalize(n, n), M.scale(n, n, r), n;
};
M.transformMat4 = function(n, r, e) {
  var i = r[0], c = r[1], s = r[2], f = r[3];
  return n[0] = e[0] * i + e[4] * c + e[8] * s + e[12] * f, n[1] = e[1] * i + e[5] * c + e[9] * s + e[13] * f, n[2] = e[2] * i + e[6] * c + e[10] * s + e[14] * f, n[3] = e[3] * i + e[7] * c + e[11] * s + e[15] * f, n;
};
M.transformQuat = function(n, r, e) {
  var i = r[0], c = r[1], s = r[2], f = e[0], l = e[1], h = e[2], t = e[3], a = t * i + l * s - h * c, d = t * c + h * i - f * s, v = t * s + f * c - l * i, y = -f * i - l * c - h * s;
  return n[0] = a * t + y * -f + d * -h - v * -l, n[1] = d * t + y * -l + v * -f - a * -h, n[2] = v * t + y * -h + a * -l - d * -f, n;
};
M.forEach = (function() {
  var n = M.create();
  return function(r, e, i, c, s, f) {
    var l, h;
    for (e || (e = 4), i || (i = 0), c ? h = Math.min(c * e + i, r.length) : h = r.length, l = i; l < h; l += e)
      n[0] = r[l], n[1] = r[l + 1], n[2] = r[l + 2], n[3] = r[l + 3], s(n, n, f), r[l] = n[0], r[l + 1] = n[1], r[l + 2] = n[2], r[l + 3] = n[3];
    return r;
  };
})();
M.str = function(n) {
  return "vec4(" + n[0] + ", " + n[1] + ", " + n[2] + ", " + n[3] + ")";
};
typeof D < "u" && (D.vec4 = M);
var j = {};
j.create = function() {
  var n = new N(4);
  return n[0] = 1, n[1] = 0, n[2] = 0, n[3] = 1, n;
};
j.clone = function(n) {
  var r = new N(4);
  return r[0] = n[0], r[1] = n[1], r[2] = n[2], r[3] = n[3], r;
};
j.copy = function(n, r) {
  return n[0] = r[0], n[1] = r[1], n[2] = r[2], n[3] = r[3], n;
};
j.identity = function(n) {
  return n[0] = 1, n[1] = 0, n[2] = 0, n[3] = 1, n;
};
j.transpose = function(n, r) {
  if (n === r) {
    var e = r[1];
    n[1] = r[2], n[2] = e;
  } else
    n[0] = r[0], n[1] = r[2], n[2] = r[1], n[3] = r[3];
  return n;
};
j.invert = function(n, r) {
  var e = r[0], i = r[1], c = r[2], s = r[3], f = e * s - c * i;
  return f ? (f = 1 / f, n[0] = s * f, n[1] = -i * f, n[2] = -c * f, n[3] = e * f, n) : null;
};
j.adjoint = function(n, r) {
  var e = r[0];
  return n[0] = r[3], n[1] = -r[1], n[2] = -r[2], n[3] = e, n;
};
j.determinant = function(n) {
  return n[0] * n[3] - n[2] * n[1];
};
j.multiply = function(n, r, e) {
  var i = r[0], c = r[1], s = r[2], f = r[3], l = e[0], h = e[1], t = e[2], a = e[3];
  return n[0] = i * l + c * t, n[1] = i * h + c * a, n[2] = s * l + f * t, n[3] = s * h + f * a, n;
};
j.mul = j.multiply;
j.rotate = function(n, r, e) {
  var i = r[0], c = r[1], s = r[2], f = r[3], l = Math.sin(e), h = Math.cos(e);
  return n[0] = i * h + c * l, n[1] = i * -l + c * h, n[2] = s * h + f * l, n[3] = s * -l + f * h, n;
};
j.scale = function(n, r, e) {
  var i = r[0], c = r[1], s = r[2], f = r[3], l = e[0], h = e[1];
  return n[0] = i * l, n[1] = c * h, n[2] = s * l, n[3] = f * h, n;
};
j.str = function(n) {
  return "mat2(" + n[0] + ", " + n[1] + ", " + n[2] + ", " + n[3] + ")";
};
typeof D < "u" && (D.mat2 = j);
var W = {};
W.create = function() {
  var n = new N(6);
  return n[0] = 1, n[1] = 0, n[2] = 0, n[3] = 1, n[4] = 0, n[5] = 0, n;
};
W.clone = function(n) {
  var r = new N(6);
  return r[0] = n[0], r[1] = n[1], r[2] = n[2], r[3] = n[3], r[4] = n[4], r[5] = n[5], r;
};
W.copy = function(n, r) {
  return n[0] = r[0], n[1] = r[1], n[2] = r[2], n[3] = r[3], n[4] = r[4], n[5] = r[5], n;
};
W.identity = function(n) {
  return n[0] = 1, n[1] = 0, n[2] = 0, n[3] = 1, n[4] = 0, n[5] = 0, n;
};
W.invert = function(n, r) {
  var e = r[0], i = r[1], c = r[2], s = r[3], f = r[4], l = r[5], h = e * s - i * c;
  return h ? (h = 1 / h, n[0] = s * h, n[1] = -i * h, n[2] = -c * h, n[3] = e * h, n[4] = (c * l - s * f) * h, n[5] = (i * f - e * l) * h, n) : null;
};
W.determinant = function(n) {
  return n[0] * n[3] - n[1] * n[2];
};
W.multiply = function(n, r, e) {
  var i = r[0], c = r[1], s = r[2], f = r[3], l = r[4], h = r[5], t = e[0], a = e[1], d = e[2], v = e[3], y = e[4], x = e[5];
  return n[0] = i * t + c * d, n[1] = i * a + c * v, n[2] = s * t + f * d, n[3] = s * a + f * v, n[4] = t * l + d * h + y, n[5] = a * l + v * h + x, n;
};
W.mul = W.multiply;
W.rotate = function(n, r, e) {
  var i = r[0], c = r[1], s = r[2], f = r[3], l = r[4], h = r[5], t = Math.sin(e), a = Math.cos(e);
  return n[0] = i * a + c * t, n[1] = -i * t + c * a, n[2] = s * a + f * t, n[3] = -s * t + a * f, n[4] = a * l + t * h, n[5] = a * h - t * l, n;
};
W.scale = function(n, r, e) {
  var i = e[0], c = e[1];
  return n[0] = r[0] * i, n[1] = r[1] * c, n[2] = r[2] * i, n[3] = r[3] * c, n[4] = r[4] * i, n[5] = r[5] * c, n;
};
W.translate = function(n, r, e) {
  return n[0] = r[0], n[1] = r[1], n[2] = r[2], n[3] = r[3], n[4] = r[4] + e[0], n[5] = r[5] + e[1], n;
};
W.str = function(n) {
  return "mat2d(" + n[0] + ", " + n[1] + ", " + n[2] + ", " + n[3] + ", " + n[4] + ", " + n[5] + ")";
};
typeof D < "u" && (D.mat2d = W);
var F = {};
F.create = function() {
  var n = new N(9);
  return n[0] = 1, n[1] = 0, n[2] = 0, n[3] = 0, n[4] = 1, n[5] = 0, n[6] = 0, n[7] = 0, n[8] = 1, n;
};
F.fromMat4 = function(n, r) {
  return n[0] = r[0], n[1] = r[1], n[2] = r[2], n[3] = r[4], n[4] = r[5], n[5] = r[6], n[6] = r[8], n[7] = r[9], n[8] = r[10], n;
};
F.clone = function(n) {
  var r = new N(9);
  return r[0] = n[0], r[1] = n[1], r[2] = n[2], r[3] = n[3], r[4] = n[4], r[5] = n[5], r[6] = n[6], r[7] = n[7], r[8] = n[8], r;
};
F.copy = function(n, r) {
  return n[0] = r[0], n[1] = r[1], n[2] = r[2], n[3] = r[3], n[4] = r[4], n[5] = r[5], n[6] = r[6], n[7] = r[7], n[8] = r[8], n;
};
F.identity = function(n) {
  return n[0] = 1, n[1] = 0, n[2] = 0, n[3] = 0, n[4] = 1, n[5] = 0, n[6] = 0, n[7] = 0, n[8] = 1, n;
};
F.transpose = function(n, r) {
  if (n === r) {
    var e = r[1], i = r[2], c = r[5];
    n[1] = r[3], n[2] = r[6], n[3] = e, n[5] = r[7], n[6] = i, n[7] = c;
  } else
    n[0] = r[0], n[1] = r[3], n[2] = r[6], n[3] = r[1], n[4] = r[4], n[5] = r[7], n[6] = r[2], n[7] = r[5], n[8] = r[8];
  return n;
};
F.invert = function(n, r) {
  var e = r[0], i = r[1], c = r[2], s = r[3], f = r[4], l = r[5], h = r[6], t = r[7], a = r[8], d = a * f - l * t, v = -a * s + l * h, y = t * s - f * h, x = e * d + i * v + c * y;
  return x ? (x = 1 / x, n[0] = d * x, n[1] = (-a * i + c * t) * x, n[2] = (l * i - c * f) * x, n[3] = v * x, n[4] = (a * e - c * h) * x, n[5] = (-l * e + c * s) * x, n[6] = y * x, n[7] = (-t * e + i * h) * x, n[8] = (f * e - i * s) * x, n) : null;
};
F.adjoint = function(n, r) {
  var e = r[0], i = r[1], c = r[2], s = r[3], f = r[4], l = r[5], h = r[6], t = r[7], a = r[8];
  return n[0] = f * a - l * t, n[1] = c * t - i * a, n[2] = i * l - c * f, n[3] = l * h - s * a, n[4] = e * a - c * h, n[5] = c * s - e * l, n[6] = s * t - f * h, n[7] = i * h - e * t, n[8] = e * f - i * s, n;
};
F.determinant = function(n) {
  var r = n[0], e = n[1], i = n[2], c = n[3], s = n[4], f = n[5], l = n[6], h = n[7], t = n[8];
  return r * (t * s - f * h) + e * (-t * c + f * l) + i * (h * c - s * l);
};
F.multiply = function(n, r, e) {
  var i = r[0], c = r[1], s = r[2], f = r[3], l = r[4], h = r[5], t = r[6], a = r[7], d = r[8], v = e[0], y = e[1], x = e[2], p = e[3], g = e[4], m = e[5], L = e[6], E = e[7], z = e[8];
  return n[0] = v * i + y * f + x * t, n[1] = v * c + y * l + x * a, n[2] = v * s + y * h + x * d, n[3] = p * i + g * f + m * t, n[4] = p * c + g * l + m * a, n[5] = p * s + g * h + m * d, n[6] = L * i + E * f + z * t, n[7] = L * c + E * l + z * a, n[8] = L * s + E * h + z * d, n;
};
F.mul = F.multiply;
F.translate = function(n, r, e) {
  var i = r[0], c = r[1], s = r[2], f = r[3], l = r[4], h = r[5], t = r[6], a = r[7], d = r[8], v = e[0], y = e[1];
  return n[0] = i, n[1] = c, n[2] = s, n[3] = f, n[4] = l, n[5] = h, n[6] = v * i + y * f + t, n[7] = v * c + y * l + a, n[8] = v * s + y * h + d, n;
};
F.rotate = function(n, r, e) {
  var i = r[0], c = r[1], s = r[2], f = r[3], l = r[4], h = r[5], t = r[6], a = r[7], d = r[8], v = Math.sin(e), y = Math.cos(e);
  return n[0] = y * i + v * f, n[1] = y * c + v * l, n[2] = y * s + v * h, n[3] = y * f - v * i, n[4] = y * l - v * c, n[5] = y * h - v * s, n[6] = t, n[7] = a, n[8] = d, n;
};
F.scale = function(n, r, e) {
  var i = e[0], c = e[1];
  return n[0] = i * r[0], n[1] = i * r[1], n[2] = i * r[2], n[3] = c * r[3], n[4] = c * r[4], n[5] = c * r[5], n[6] = r[6], n[7] = r[7], n[8] = r[8], n;
};
F.fromMat2d = function(n, r) {
  return n[0] = r[0], n[1] = r[1], n[2] = 0, n[3] = r[2], n[4] = r[3], n[5] = 0, n[6] = r[4], n[7] = r[5], n[8] = 1, n;
};
F.fromQuat = function(n, r) {
  var e = r[0], i = r[1], c = r[2], s = r[3], f = e + e, l = i + i, h = c + c, t = e * f, a = e * l, d = e * h, v = i * l, y = i * h, x = c * h, p = s * f, g = s * l, m = s * h;
  return n[0] = 1 - (v + x), n[3] = a + m, n[6] = d - g, n[1] = a - m, n[4] = 1 - (t + x), n[7] = y + p, n[2] = d + g, n[5] = y - p, n[8] = 1 - (t + v), n;
};
F.normalFromMat4 = function(n, r) {
  var e = r[0], i = r[1], c = r[2], s = r[3], f = r[4], l = r[5], h = r[6], t = r[7], a = r[8], d = r[9], v = r[10], y = r[11], x = r[12], p = r[13], g = r[14], m = r[15], L = e * l - i * f, E = e * h - c * f, z = e * t - s * f, q = i * h - c * l, T = i * t - s * l, U = c * t - s * h, Y = a * p - d * x, O = a * g - v * x, B = a * m - y * x, P = d * g - v * p, k = d * m - y * p, V = v * m - y * g, b = L * V - E * k + z * P + q * B - T * O + U * Y;
  return b ? (b = 1 / b, n[0] = (l * V - h * k + t * P) * b, n[1] = (h * B - f * V - t * O) * b, n[2] = (f * k - l * B + t * Y) * b, n[3] = (c * k - i * V - s * P) * b, n[4] = (e * V - c * B + s * O) * b, n[5] = (i * B - e * k - s * Y) * b, n[6] = (p * U - g * T + m * q) * b, n[7] = (g * z - x * U - m * E) * b, n[8] = (x * T - p * z + m * L) * b, n) : null;
};
F.str = function(n) {
  return "mat3(" + n[0] + ", " + n[1] + ", " + n[2] + ", " + n[3] + ", " + n[4] + ", " + n[5] + ", " + n[6] + ", " + n[7] + ", " + n[8] + ")";
};
typeof D < "u" && (D.mat3 = F);
var I = {};
I.create = function() {
  var n = new N(16);
  return n[0] = 1, n[1] = 0, n[2] = 0, n[3] = 0, n[4] = 0, n[5] = 1, n[6] = 0, n[7] = 0, n[8] = 0, n[9] = 0, n[10] = 1, n[11] = 0, n[12] = 0, n[13] = 0, n[14] = 0, n[15] = 1, n;
};
I.clone = function(n) {
  var r = new N(16);
  return r[0] = n[0], r[1] = n[1], r[2] = n[2], r[3] = n[3], r[4] = n[4], r[5] = n[5], r[6] = n[6], r[7] = n[7], r[8] = n[8], r[9] = n[9], r[10] = n[10], r[11] = n[11], r[12] = n[12], r[13] = n[13], r[14] = n[14], r[15] = n[15], r;
};
I.copy = function(n, r) {
  return n[0] = r[0], n[1] = r[1], n[2] = r[2], n[3] = r[3], n[4] = r[4], n[5] = r[5], n[6] = r[6], n[7] = r[7], n[8] = r[8], n[9] = r[9], n[10] = r[10], n[11] = r[11], n[12] = r[12], n[13] = r[13], n[14] = r[14], n[15] = r[15], n;
};
I.identity = function(n) {
  return n[0] = 1, n[1] = 0, n[2] = 0, n[3] = 0, n[4] = 0, n[5] = 1, n[6] = 0, n[7] = 0, n[8] = 0, n[9] = 0, n[10] = 1, n[11] = 0, n[12] = 0, n[13] = 0, n[14] = 0, n[15] = 1, n;
};
I.transpose = function(n, r) {
  if (n === r) {
    var e = r[1], i = r[2], c = r[3], s = r[6], f = r[7], l = r[11];
    n[1] = r[4], n[2] = r[8], n[3] = r[12], n[4] = e, n[6] = r[9], n[7] = r[13], n[8] = i, n[9] = s, n[11] = r[14], n[12] = c, n[13] = f, n[14] = l;
  } else
    n[0] = r[0], n[1] = r[4], n[2] = r[8], n[3] = r[12], n[4] = r[1], n[5] = r[5], n[6] = r[9], n[7] = r[13], n[8] = r[2], n[9] = r[6], n[10] = r[10], n[11] = r[14], n[12] = r[3], n[13] = r[7], n[14] = r[11], n[15] = r[15];
  return n;
};
I.invert = function(n, r) {
  var e = r[0], i = r[1], c = r[2], s = r[3], f = r[4], l = r[5], h = r[6], t = r[7], a = r[8], d = r[9], v = r[10], y = r[11], x = r[12], p = r[13], g = r[14], m = r[15], L = e * l - i * f, E = e * h - c * f, z = e * t - s * f, q = i * h - c * l, T = i * t - s * l, U = c * t - s * h, Y = a * p - d * x, O = a * g - v * x, B = a * m - y * x, P = d * g - v * p, k = d * m - y * p, V = v * m - y * g, b = L * V - E * k + z * P + q * B - T * O + U * Y;
  return b ? (b = 1 / b, n[0] = (l * V - h * k + t * P) * b, n[1] = (c * k - i * V - s * P) * b, n[2] = (p * U - g * T + m * q) * b, n[3] = (v * T - d * U - y * q) * b, n[4] = (h * B - f * V - t * O) * b, n[5] = (e * V - c * B + s * O) * b, n[6] = (g * z - x * U - m * E) * b, n[7] = (a * U - v * z + y * E) * b, n[8] = (f * k - l * B + t * Y) * b, n[9] = (i * B - e * k - s * Y) * b, n[10] = (x * T - p * z + m * L) * b, n[11] = (d * z - a * T - y * L) * b, n[12] = (l * O - f * P - h * Y) * b, n[13] = (e * P - i * O + c * Y) * b, n[14] = (p * E - x * q - g * L) * b, n[15] = (a * q - d * E + v * L) * b, n) : null;
};
I.adjoint = function(n, r) {
  var e = r[0], i = r[1], c = r[2], s = r[3], f = r[4], l = r[5], h = r[6], t = r[7], a = r[8], d = r[9], v = r[10], y = r[11], x = r[12], p = r[13], g = r[14], m = r[15];
  return n[0] = l * (v * m - y * g) - d * (h * m - t * g) + p * (h * y - t * v), n[1] = -(i * (v * m - y * g) - d * (c * m - s * g) + p * (c * y - s * v)), n[2] = i * (h * m - t * g) - l * (c * m - s * g) + p * (c * t - s * h), n[3] = -(i * (h * y - t * v) - l * (c * y - s * v) + d * (c * t - s * h)), n[4] = -(f * (v * m - y * g) - a * (h * m - t * g) + x * (h * y - t * v)), n[5] = e * (v * m - y * g) - a * (c * m - s * g) + x * (c * y - s * v), n[6] = -(e * (h * m - t * g) - f * (c * m - s * g) + x * (c * t - s * h)), n[7] = e * (h * y - t * v) - f * (c * y - s * v) + a * (c * t - s * h), n[8] = f * (d * m - y * p) - a * (l * m - t * p) + x * (l * y - t * d), n[9] = -(e * (d * m - y * p) - a * (i * m - s * p) + x * (i * y - s * d)), n[10] = e * (l * m - t * p) - f * (i * m - s * p) + x * (i * t - s * l), n[11] = -(e * (l * y - t * d) - f * (i * y - s * d) + a * (i * t - s * l)), n[12] = -(f * (d * g - v * p) - a * (l * g - h * p) + x * (l * v - h * d)), n[13] = e * (d * g - v * p) - a * (i * g - c * p) + x * (i * v - c * d), n[14] = -(e * (l * g - h * p) - f * (i * g - c * p) + x * (i * h - c * l)), n[15] = e * (l * v - h * d) - f * (i * v - c * d) + a * (i * h - c * l), n;
};
I.determinant = function(n) {
  var r = n[0], e = n[1], i = n[2], c = n[3], s = n[4], f = n[5], l = n[6], h = n[7], t = n[8], a = n[9], d = n[10], v = n[11], y = n[12], x = n[13], p = n[14], g = n[15], m = r * f - e * s, L = r * l - i * s, E = r * h - c * s, z = e * l - i * f, q = e * h - c * f, T = i * h - c * l, U = t * x - a * y, Y = t * p - d * y, O = t * g - v * y, B = a * p - d * x, P = a * g - v * x, k = d * g - v * p;
  return m * k - L * P + E * B + z * O - q * Y + T * U;
};
I.multiply = function(n, r, e) {
  var i = r[0], c = r[1], s = r[2], f = r[3], l = r[4], h = r[5], t = r[6], a = r[7], d = r[8], v = r[9], y = r[10], x = r[11], p = r[12], g = r[13], m = r[14], L = r[15], E = e[0], z = e[1], q = e[2], T = e[3];
  return n[0] = E * i + z * l + q * d + T * p, n[1] = E * c + z * h + q * v + T * g, n[2] = E * s + z * t + q * y + T * m, n[3] = E * f + z * a + q * x + T * L, E = e[4], z = e[5], q = e[6], T = e[7], n[4] = E * i + z * l + q * d + T * p, n[5] = E * c + z * h + q * v + T * g, n[6] = E * s + z * t + q * y + T * m, n[7] = E * f + z * a + q * x + T * L, E = e[8], z = e[9], q = e[10], T = e[11], n[8] = E * i + z * l + q * d + T * p, n[9] = E * c + z * h + q * v + T * g, n[10] = E * s + z * t + q * y + T * m, n[11] = E * f + z * a + q * x + T * L, E = e[12], z = e[13], q = e[14], T = e[15], n[12] = E * i + z * l + q * d + T * p, n[13] = E * c + z * h + q * v + T * g, n[14] = E * s + z * t + q * y + T * m, n[15] = E * f + z * a + q * x + T * L, n;
};
I.mul = I.multiply;
I.translate = function(n, r, e) {
  var i = e[0], c = e[1], s = e[2], f, l, h, t, a, d, v, y, x, p, g, m;
  return r === n ? (n[12] = r[0] * i + r[4] * c + r[8] * s + r[12], n[13] = r[1] * i + r[5] * c + r[9] * s + r[13], n[14] = r[2] * i + r[6] * c + r[10] * s + r[14], n[15] = r[3] * i + r[7] * c + r[11] * s + r[15]) : (f = r[0], l = r[1], h = r[2], t = r[3], a = r[4], d = r[5], v = r[6], y = r[7], x = r[8], p = r[9], g = r[10], m = r[11], n[0] = f, n[1] = l, n[2] = h, n[3] = t, n[4] = a, n[5] = d, n[6] = v, n[7] = y, n[8] = x, n[9] = p, n[10] = g, n[11] = m, n[12] = f * i + a * c + x * s + r[12], n[13] = l * i + d * c + p * s + r[13], n[14] = h * i + v * c + g * s + r[14], n[15] = t * i + y * c + m * s + r[15]), n;
};
I.scale = function(n, r, e) {
  var i = e[0], c = e[1], s = e[2];
  return n[0] = r[0] * i, n[1] = r[1] * i, n[2] = r[2] * i, n[3] = r[3] * i, n[4] = r[4] * c, n[5] = r[5] * c, n[6] = r[6] * c, n[7] = r[7] * c, n[8] = r[8] * s, n[9] = r[9] * s, n[10] = r[10] * s, n[11] = r[11] * s, n[12] = r[12], n[13] = r[13], n[14] = r[14], n[15] = r[15], n;
};
I.rotate = function(n, r, e, i) {
  var c = i[0], s = i[1], f = i[2], l = Math.sqrt(c * c + s * s + f * f), h, t, a, d, v, y, x, p, g, m, L, E, z, q, T, U, Y, O, B, P, k, V, b, K;
  return Math.abs(l) < G ? null : (l = 1 / l, c *= l, s *= l, f *= l, h = Math.sin(e), t = Math.cos(e), a = 1 - t, d = r[0], v = r[1], y = r[2], x = r[3], p = r[4], g = r[5], m = r[6], L = r[7], E = r[8], z = r[9], q = r[10], T = r[11], U = c * c * a + t, Y = s * c * a + f * h, O = f * c * a - s * h, B = c * s * a - f * h, P = s * s * a + t, k = f * s * a + c * h, V = c * f * a + s * h, b = s * f * a - c * h, K = f * f * a + t, n[0] = d * U + p * Y + E * O, n[1] = v * U + g * Y + z * O, n[2] = y * U + m * Y + q * O, n[3] = x * U + L * Y + T * O, n[4] = d * B + p * P + E * k, n[5] = v * B + g * P + z * k, n[6] = y * B + m * P + q * k, n[7] = x * B + L * P + T * k, n[8] = d * V + p * b + E * K, n[9] = v * V + g * b + z * K, n[10] = y * V + m * b + q * K, n[11] = x * V + L * b + T * K, r !== n && (n[12] = r[12], n[13] = r[13], n[14] = r[14], n[15] = r[15]), n);
};
I.rotateX = function(n, r, e) {
  var i = Math.sin(e), c = Math.cos(e), s = r[4], f = r[5], l = r[6], h = r[7], t = r[8], a = r[9], d = r[10], v = r[11];
  return r !== n && (n[0] = r[0], n[1] = r[1], n[2] = r[2], n[3] = r[3], n[12] = r[12], n[13] = r[13], n[14] = r[14], n[15] = r[15]), n[4] = s * c + t * i, n[5] = f * c + a * i, n[6] = l * c + d * i, n[7] = h * c + v * i, n[8] = t * c - s * i, n[9] = a * c - f * i, n[10] = d * c - l * i, n[11] = v * c - h * i, n;
};
I.rotateY = function(n, r, e) {
  var i = Math.sin(e), c = Math.cos(e), s = r[0], f = r[1], l = r[2], h = r[3], t = r[8], a = r[9], d = r[10], v = r[11];
  return r !== n && (n[4] = r[4], n[5] = r[5], n[6] = r[6], n[7] = r[7], n[12] = r[12], n[13] = r[13], n[14] = r[14], n[15] = r[15]), n[0] = s * c - t * i, n[1] = f * c - a * i, n[2] = l * c - d * i, n[3] = h * c - v * i, n[8] = s * i + t * c, n[9] = f * i + a * c, n[10] = l * i + d * c, n[11] = h * i + v * c, n;
};
I.rotateZ = function(n, r, e) {
  var i = Math.sin(e), c = Math.cos(e), s = r[0], f = r[1], l = r[2], h = r[3], t = r[4], a = r[5], d = r[6], v = r[7];
  return r !== n && (n[8] = r[8], n[9] = r[9], n[10] = r[10], n[11] = r[11], n[12] = r[12], n[13] = r[13], n[14] = r[14], n[15] = r[15]), n[0] = s * c + t * i, n[1] = f * c + a * i, n[2] = l * c + d * i, n[3] = h * c + v * i, n[4] = t * c - s * i, n[5] = a * c - f * i, n[6] = d * c - l * i, n[7] = v * c - h * i, n;
};
I.fromRotationTranslation = function(n, r, e) {
  var i = r[0], c = r[1], s = r[2], f = r[3], l = i + i, h = c + c, t = s + s, a = i * l, d = i * h, v = i * t, y = c * h, x = c * t, p = s * t, g = f * l, m = f * h, L = f * t;
  return n[0] = 1 - (y + p), n[1] = d + L, n[2] = v - m, n[3] = 0, n[4] = d - L, n[5] = 1 - (a + p), n[6] = x + g, n[7] = 0, n[8] = v + m, n[9] = x - g, n[10] = 1 - (a + y), n[11] = 0, n[12] = e[0], n[13] = e[1], n[14] = e[2], n[15] = 1, n;
};
I.fromQuat = function(n, r) {
  var e = r[0], i = r[1], c = r[2], s = r[3], f = e + e, l = i + i, h = c + c, t = e * f, a = e * l, d = e * h, v = i * l, y = i * h, x = c * h, p = s * f, g = s * l, m = s * h;
  return n[0] = 1 - (v + x), n[1] = a + m, n[2] = d - g, n[3] = 0, n[4] = a - m, n[5] = 1 - (t + x), n[6] = y + p, n[7] = 0, n[8] = d + g, n[9] = y - p, n[10] = 1 - (t + v), n[11] = 0, n[12] = 0, n[13] = 0, n[14] = 0, n[15] = 1, n;
};
I.frustum = function(n, r, e, i, c, s, f) {
  var l = 1 / (e - r), h = 1 / (c - i), t = 1 / (s - f);
  return n[0] = s * 2 * l, n[1] = 0, n[2] = 0, n[3] = 0, n[4] = 0, n[5] = s * 2 * h, n[6] = 0, n[7] = 0, n[8] = (e + r) * l, n[9] = (c + i) * h, n[10] = (f + s) * t, n[11] = -1, n[12] = 0, n[13] = 0, n[14] = f * s * 2 * t, n[15] = 0, n;
};
I.perspective = function(n, r, e, i, c) {
  var s = 1 / Math.tan(r / 2), f = 1 / (i - c);
  return n[0] = s / e, n[1] = 0, n[2] = 0, n[3] = 0, n[4] = 0, n[5] = s, n[6] = 0, n[7] = 0, n[8] = 0, n[9] = 0, n[10] = (c + i) * f, n[11] = -1, n[12] = 0, n[13] = 0, n[14] = 2 * c * i * f, n[15] = 0, n;
};
I.ortho = function(n, r, e, i, c, s, f) {
  var l = 1 / (r - e), h = 1 / (i - c), t = 1 / (s - f);
  return n[0] = -2 * l, n[1] = 0, n[2] = 0, n[3] = 0, n[4] = 0, n[5] = -2 * h, n[6] = 0, n[7] = 0, n[8] = 0, n[9] = 0, n[10] = 2 * t, n[11] = 0, n[12] = (r + e) * l, n[13] = (c + i) * h, n[14] = (f + s) * t, n[15] = 1, n;
};
I.lookAt = function(n, r, e, i) {
  var c, s, f, l, h, t, a, d, v, y, x = r[0], p = r[1], g = r[2], m = i[0], L = i[1], E = i[2], z = e[0], q = e[1], T = e[2];
  return Math.abs(x - z) < G && Math.abs(p - q) < G && Math.abs(g - T) < G ? I.identity(n) : (a = x - z, d = p - q, v = g - T, y = 1 / Math.sqrt(a * a + d * d + v * v), a *= y, d *= y, v *= y, c = L * v - E * d, s = E * a - m * v, f = m * d - L * a, y = Math.sqrt(c * c + s * s + f * f), y ? (y = 1 / y, c *= y, s *= y, f *= y) : (c = 0, s = 0, f = 0), l = d * f - v * s, h = v * c - a * f, t = a * s - d * c, y = Math.sqrt(l * l + h * h + t * t), y ? (y = 1 / y, l *= y, h *= y, t *= y) : (l = 0, h = 0, t = 0), n[0] = c, n[1] = l, n[2] = a, n[3] = 0, n[4] = s, n[5] = h, n[6] = d, n[7] = 0, n[8] = f, n[9] = t, n[10] = v, n[11] = 0, n[12] = -(c * x + s * p + f * g), n[13] = -(l * x + h * p + t * g), n[14] = -(a * x + d * p + v * g), n[15] = 1, n);
};
I.str = function(n) {
  return "mat4(" + n[0] + ", " + n[1] + ", " + n[2] + ", " + n[3] + ", " + n[4] + ", " + n[5] + ", " + n[6] + ", " + n[7] + ", " + n[8] + ", " + n[9] + ", " + n[10] + ", " + n[11] + ", " + n[12] + ", " + n[13] + ", " + n[14] + ", " + n[15] + ")";
};
typeof D < "u" && (D.mat4 = I);
var C = {};
C.create = function() {
  var n = new N(4);
  return n[0] = 0, n[1] = 0, n[2] = 0, n[3] = 1, n;
};
C.rotationTo = (function() {
  var n = w.create(), r = w.fromValues(1, 0, 0), e = w.fromValues(0, 1, 0);
  return function(i, c, s) {
    var f = w.dot(c, s);
    return f < -0.999999 ? (w.cross(n, r, c), w.length(n) < 1e-6 && w.cross(n, e, c), w.normalize(n, n), C.setAxisAngle(i, n, Math.PI), i) : f > 0.999999 ? (i[0] = 0, i[1] = 0, i[2] = 0, i[3] = 1, i) : (w.cross(n, c, s), i[0] = n[0], i[1] = n[1], i[2] = n[2], i[3] = 1 + f, C.normalize(i, i));
  };
})();
C.setAxes = (function() {
  var n = F.create();
  return function(r, e, i, c) {
    return n[0] = i[0], n[3] = i[1], n[6] = i[2], n[1] = c[0], n[4] = c[1], n[7] = c[2], n[2] = e[0], n[5] = e[1], n[8] = e[2], C.normalize(r, C.fromMat3(r, n));
  };
})();
C.clone = M.clone;
C.fromValues = M.fromValues;
C.copy = M.copy;
C.set = M.set;
C.identity = function(n) {
  return n[0] = 0, n[1] = 0, n[2] = 0, n[3] = 1, n;
};
C.setAxisAngle = function(n, r, e) {
  e = e * 0.5;
  var i = Math.sin(e);
  return n[0] = i * r[0], n[1] = i * r[1], n[2] = i * r[2], n[3] = Math.cos(e), n;
};
C.add = M.add;
C.multiply = function(n, r, e) {
  var i = r[0], c = r[1], s = r[2], f = r[3], l = e[0], h = e[1], t = e[2], a = e[3];
  return n[0] = i * a + f * l + c * t - s * h, n[1] = c * a + f * h + s * l - i * t, n[2] = s * a + f * t + i * h - c * l, n[3] = f * a - i * l - c * h - s * t, n;
};
C.mul = C.multiply;
C.scale = M.scale;
C.rotateX = function(n, r, e) {
  e *= 0.5;
  var i = r[0], c = r[1], s = r[2], f = r[3], l = Math.sin(e), h = Math.cos(e);
  return n[0] = i * h + f * l, n[1] = c * h + s * l, n[2] = s * h - c * l, n[3] = f * h - i * l, n;
};
C.rotateY = function(n, r, e) {
  e *= 0.5;
  var i = r[0], c = r[1], s = r[2], f = r[3], l = Math.sin(e), h = Math.cos(e);
  return n[0] = i * h - s * l, n[1] = c * h + f * l, n[2] = s * h + i * l, n[3] = f * h - c * l, n;
};
C.rotateZ = function(n, r, e) {
  e *= 0.5;
  var i = r[0], c = r[1], s = r[2], f = r[3], l = Math.sin(e), h = Math.cos(e);
  return n[0] = i * h + c * l, n[1] = c * h - i * l, n[2] = s * h + f * l, n[3] = f * h - s * l, n;
};
C.calculateW = function(n, r) {
  var e = r[0], i = r[1], c = r[2];
  return n[0] = e, n[1] = i, n[2] = c, n[3] = -Math.sqrt(Math.abs(1 - e * e - i * i - c * c)), n;
};
C.dot = M.dot;
C.lerp = M.lerp;
C.slerp = function(n, r, e, i) {
  var c = r[0], s = r[1], f = r[2], l = r[3], h = e[0], t = e[1], a = e[2], d = e[3], v, y, x, p, g;
  return y = c * h + s * t + f * a + l * d, y < 0 && (y = -y, h = -h, t = -t, a = -a, d = -d), 1 - y > 1e-6 ? (v = Math.acos(y), x = Math.sin(v), p = Math.sin((1 - i) * v) / x, g = Math.sin(i * v) / x) : (p = 1 - i, g = i), n[0] = p * c + g * h, n[1] = p * s + g * t, n[2] = p * f + g * a, n[3] = p * l + g * d, n;
};
C.invert = function(n, r) {
  var e = r[0], i = r[1], c = r[2], s = r[3], f = e * e + i * i + c * c + s * s, l = f ? 1 / f : 0;
  return n[0] = -e * l, n[1] = -i * l, n[2] = -c * l, n[3] = s * l, n;
};
C.conjugate = function(n, r) {
  return n[0] = -r[0], n[1] = -r[1], n[2] = -r[2], n[3] = r[3], n;
};
C.length = M.length;
C.len = C.length;
C.squaredLength = M.squaredLength;
C.sqrLen = C.squaredLength;
C.normalize = M.normalize;
C.fromMat3 = (function() {
  var n = typeof Int8Array < "u" ? new Int8Array([1, 2, 0]) : [1, 2, 0];
  return function(r, e) {
    var i = e[0] + e[4] + e[8], c;
    if (i > 0)
      c = Math.sqrt(i + 1), r[3] = 0.5 * c, c = 0.5 / c, r[0] = (e[7] - e[5]) * c, r[1] = (e[2] - e[6]) * c, r[2] = (e[3] - e[1]) * c;
    else {
      var s = 0;
      e[4] > e[0] && (s = 1), e[8] > e[s * 3 + s] && (s = 2);
      var f = n[s], l = n[f];
      c = Math.sqrt(e[s * 3 + s] - e[f * 3 + f] - e[l * 3 + l] + 1), r[s] = 0.5 * c, c = 0.5 / c, r[3] = (e[l * 3 + f] - e[f * 3 + l]) * c, r[f] = (e[f * 3 + s] + e[s * 3 + f]) * c, r[l] = (e[l * 3 + s] + e[s * 3 + l]) * c;
    }
    return r;
  };
})();
C.str = function(n) {
  return "quat(" + n[0] + ", " + n[1] + ", " + n[2] + ", " + n[3] + ")";
};
typeof D < "u" && (D.quat = C);
D.vec3.calcNormal = function(n, r, e, i) {
  let c, s, f, l, h, t, a, d, v, y;
  c = e[0] - r[0], s = e[1] - r[1], f = e[2] - r[2], l = n[0] - r[0], h = n[1] - r[1], t = n[2] - r[2], a = s * t - f * h, d = f * l - c * t, v = c * h - s * l;
  const x = a * a + d * d + v * v;
  return x > 0 ? (y = 1 / Math.sqrt(x), i[0] = a * y, i[1] = d * y, i[2] = v * y) : (i[0] = 0, i[1] = 0, i[2] = 0), i;
};
D.vec4.calcNormal = function(n, r, e, i, c) {
  let s, f, l, h, t, a, d, v, y, x, p, g, m;
  h = e[0] - r[0], t = e[1] - r[1], a = e[2] - r[2], d = n[0] - r[0], v = n[1] - r[1], y = n[2] - r[2], x = t * y - a * v, p = a * d - h * y, g = h * v - t * d;
  const L = x * x + p * p + g * g;
  L > 0 ? (m = 1 / Math.sqrt(L), s = x * m, f = p * m, l = g * m) : (s = 0, f = 0, l = 0), h = n[0] - i[0], t = n[1] - i[1], a = n[2] - i[2], d = e[0] - i[0], v = e[1] - i[1], y = e[2] - i[2], x = t * y - a * v, p = a * d - h * y, g = h * v - t * d;
  const E = x * x + p * p + g * g;
  E > 0 && (m = 1 / Math.sqrt(E), s += x * m, f += p * m, l += g * m);
  const z = s * s + f * f + l * l;
  return z > 0 ? (m = 1 / Math.sqrt(z), c[0] = s * m, c[1] = f * m, c[2] = l * m) : (c[0] = 0, c[1] = 0, c[2] = 0), c;
};
D.mat4.translateZ = function(n, r, e) {
  let i, c, s, f, l, h, t, a, d, v, y, x;
  return !e || n === e ? (n[12] += n[8] * r, n[13] += n[9] * r, n[14] += n[10] * r, n[15] += n[11] * r, n) : (i = n[0], c = n[1], s = n[2], f = n[3], l = n[4], h = n[5], t = n[6], a = n[7], d = n[8], v = n[9], y = n[10], x = n[11], e[0] = i, e[1] = c, e[2] = s, e[3] = f, e[4] = l, e[5] = h, e[6] = t, e[7] = a, e[8] = d, e[9] = v, e[10] = y, e[11] = x, e[12] += d * r, e[13] += v * r, e[14] += y * r, e[15] += x * r, e);
};
D.mat4.rotateQuat = function(n, r, e) {
  let i, c, s, f;
  i = e[0], c = e[1], s = e[2], f = e[3];
  let l = Math.sqrt(i * i + c * c + s * s + f * f);
  return i /= l, c /= l, s /= l, f /= l, D.mat4.multiply(n, r, [
    1 - 2 * (c * c + s * s),
    2 * (i * c + s * f),
    2 * (i * s - c * f),
    0,
    2 * (i * c - s * f),
    1 - 2 * (i * i + s * s),
    2 * (s * c + i * f),
    0,
    2 * (i * s + c * f),
    2 * (c * s - i * f),
    1 - 2 * (i * i + c * c),
    0,
    0,
    0,
    0,
    1
  ]);
};
D.mat4.extractRotation = function(n, r) {
  let e = 1 / D.vec3.length([r[0], r[1], r[2]]), i = 1 / D.vec3.length([r[4], r[5], r[6]]), c = 1 / D.vec3.length([r[8], r[9], r[10]]);
  return n[0] = r[0] * e, n[1] = r[1] * e, n[2] = r[2] * e, n[4] = r[4] * i, n[5] = r[5] * i, n[6] = r[6] * i, n[8] = r[8] * c, n[9] = r[9] * c, n[10] = r[10] * c, n;
};
D.mat3.toMat4 = function(n, r) {
  return r || (r = D.mat4.create()), r[15] = 1, r[14] = 0, r[13] = 0, r[12] = 0, r[11] = 0, r[10] = n[8], r[9] = n[7], r[8] = n[6], r[7] = 0, r[6] = n[5], r[5] = n[4], r[4] = n[3], r[3] = 0, r[2] = n[2], r[1] = n[1], r[0] = n[0], r;
};
D.mat3.fromMat4 = function(n, r) {
  return n[0] = r[0], n[1] = r[1], n[2] = r[2], n[3] = r[4], n[4] = r[5], n[5] = r[6], n[6] = r[8], n[7] = r[9], n[8] = r[10], n;
};
D.mat4.perspective = function(n, r, e, i, c) {
  c || (c = D.mat4.create());
  let s = e * Math.tan(n * Math.PI / 360), f = s * r;
  return D.mat4.frustum(c, -f, f, -s, s, e, i);
};
D.mat4.multiplyVec3 = function(n, r) {
  const e = new Float32Array(3), i = n[0], c = n[1], s = n[2];
  return e[0] = r[0] * i + r[4] * c + r[8] * s + r[12], e[1] = r[1] * i + r[5] * c + r[9] * s + r[13], e[2] = r[2] * i + r[6] * c + r[10] * s + r[14], e;
};
D.mat4.toInverseMat3 = function(n, r) {
  let e = n[0], i = n[1], c = n[2], s = n[4], f = n[5], l = n[6], h = n[8], t = n[9], a = n[10], d = a * f - l * t, v = -a * s + l * h, y = t * s - f * h, x = e * d + i * v + c * y, p;
  return x ? (p = 1 / x, r || (r = D.mat3.create()), r[0] = d * p, r[1] = (-a * i + c * t) * p, r[2] = (l * i - c * f) * p, r[3] = v * p, r[4] = (a * e - c * h) * p, r[5] = (-l * e + c * s) * p, r[6] = y * p, r[7] = (-t * e + i * h) * p, r[8] = (f * e - i * s) * p, r) : null;
};
const r1 = { showname: !0 };
class u {
  /**
   * Get the layer, appending it to the document if needed
   *
   * @return {HTMLElement} layer
   */
  static getLayer() {
    return this.layer || (this.layer = document.createElement("div"), this.layer.className = "entity-overlay", Object.assign(this.layer.style, {
      position: "fixed",
      top: "0px",
      left: "0px",
      width: "100%",
      height: "100%",
      overflow: "hidden",
      pointerEvents: "none",
      // above the scene canvas (0), below the UI components (50+)
      zIndex: "2"
    })), this.layer.parentNode || document.body.appendChild(this.layer), this.layer;
  }
  /**
   * Add an overlay to the layer
   *
   * @param {HTMLElement} element
   */
  static append(r) {
    const e = this.getLayer();
    r.parentNode !== e && e.appendChild(r);
  }
}
/**
 * @var {HTMLElement} the layer, created on first use
 */
A(u, "layer", null);
const e1 = D.vec4, Q = new Float32Array(4), J = new Float32Array(2), Z = window.devicePixelRatio || 1, _ = document.createElement("canvas"), H = _.getContext("2d", { willReadFrequently: !0 });
typeof CanvasRenderingContext2D < "u" && (CanvasRenderingContext2D.prototype.outlineText = function(r, e, i) {
  this.fillText(r, e - 1, i), this.fillText(r, e, i - 1), this.fillText(r, e + 1, i), this.fillText(r, e, i + 1);
});
function X(n, r, e, i, c, s, f) {
  n.textBaseline = "top", n.lineWidth = 1, n.shadowColor = "#000", n.shadowBlur = f, n.shadowOffsetX = c, n.shadowOffsetY = s, n.fillStyle = "black", n.fillText(r, e, i);
}
const i1 = (function() {
  const r = 12 * Z, e = "Testing";
  H.font = r + "px Arial";
  const i = H.measureText(e).width + 10, c = r * 3 * (e.length ? 2 : 1);
  _.width = i, _.height = c, H.font = r + "px Arial", H.textBaseline = "top", X(H, e, 5, 0, 0, -1, 0), X(H, e, 5, 0, 0, 1, 0), X(H, e, 5, 0, -1, 0, 0), X(H, e, 5, 0, 1, 0, 0), H.fillStyle = "white", H.strokeStyle = "black", H.strokeText(e, 5, 0), H.fillText(e, 5, 0);
  const f = H.getImageData(0, 0, i, c).data;
  let l = 0;
  for (let t = 0; t < f.length; t += 4)
    l += (255 - f[t]) / 255 * f[t + 3];
  const h = l / (f.length / 4) / 2.55;
  return _.width = _.height = 0, !window.chrome || h > 6.15;
})();
class c1 {
  constructor() {
    this.TYPE = {
      NONE: 0,
      LOADING: 1,
      COMPLETE: 2
    }, this.STYLE = {
      DEFAULT: 0,
      MOB: 1,
      NPC: 2,
      ITEM: 3,
      ADMIN: 4
    }, this.load = this.TYPE.NONE, this.name = "", this.fakename = "", this.party_name = "", this.guild_name = "", this.guild_rank = "", this.title_name = "", this.emblem = null, this.gifEmblem = null, this.display = !1, this.canvas = document.createElement("canvas"), this.canvas.className = "entity-display", this.ctx = this.canvas.getContext("2d"), this.canvas.style.position = "absolute", this.canvas.style.zIndex = 1;
  }
  /**
   * Set emblem image and optional animated canvas (GIF)
   * @param {Image} image - static emblem image
   * @param {Canvas|null} animatedCanvas - GIF spritesheet with metadata
   */
  setEmblem(r, e) {
    this.emblem = r, this.gifEmblem = e || null;
  }
  /**
   * Add GUI to html
   */
  add() {
    this.display = !0;
  }
  /**
   * Remove GUI from html
   */
  remove() {
    this.canvas.remove(), this.display = !1;
  }
  /**
   * Clean it (remove informations)
   */
  clean() {
    this.remove();
  }
  /**
   * Update the display
   * @param {string} color
   */
  update(r) {
    r = r || this.STYLE.DEFAULT;
    const e = new Array(2), i = 12 * Z, c = this.ctx, s = (this.emblem && (r === this.STYLE.DEFAULT || r === this.STYLE.ADMIN || r === this.STYLE.MOB || r === this.STYLE.NPC) ? 26 : 0) + 5, f = 5;
    e[0] = this.fakename ? this.fakename.split("#")[0] : this.name.split("#")[0], e[1] = "", this.party_name.length && (r === this.STYLE.DEFAULT || r === this.STYLE.ADMIN || r === this.STYLE.MOB || r === this.STYLE.NPC) && (e[0] += " (" + this.party_name + ")"), this.guild_name.length && (r === this.STYLE.DEFAULT || r === this.STYLE.ADMIN || r === this.STYLE.MOB || r === this.STYLE.NPC) ? (e[1] = this.guild_name, this.guild_rank.length && r1.showname && (e[1] += " [" + this.guild_rank + "]")) : this.guild_rank.length && (r === this.STYLE.DEFAULT || r === this.STYLE.ADMIN || r === this.STYLE.MOB || r === this.STYLE.NPC) && (e[1] = this.guild_rank), this.title_name.length && (r === this.STYLE.DEFAULT || r === this.STYLE.ADMIN || r === this.STYLE.MOB || r === this.STYLE.NPC) && (e[0] = "[" + this.title_name + "] " + e[0]);
    const l = "bold ";
    c.font = l + i + "px Arial";
    const h = Math.max(c.measureText(e[0]).width, c.measureText(e[1]).width) + s + 5, t = i * 3 * (e[1].length ? 2 : 1) + f;
    if (c.canvas.width = h, c.canvas.height = t, this.emblem && (r === this.STYLE.DEFAULT || r === this.STYLE.ADMIN || r === this.STYLE.MOB || r === this.STYLE.NPC))
      if (this.gifEmblem) {
        const v = this.gifEmblem.frameWidth, y = this.gifEmblem.frameHeight;
        c.drawImage(this.gifEmblem, 0, 0, v, y, 0, f, 24, 24);
      } else
        c.drawImage(this.emblem, 0, f, 24, 24);
    let a = "white";
    switch (r) {
      case this.STYLE.MOB:
        a = "#ffc6c6";
        break;
      case this.STYLE.NPC:
        a = "#94bdf7";
        break;
      case this.STYLE.ITEM:
        a = "#FFEF94";
        break;
      case this.STYLE.ADMIN:
        a = "#ffff00";
        break;
    }
    const d = "bold ";
    c.font = d + i + "px Arial", c.textBaseline = "top", i1 ? (c.translate(0.5, 0.5), c.fillStyle = "black", c.outlineText(e[0], s, f), c.outlineText(e[1], s, i * 1.2 + f), c.fillStyle = a, c.fillText(e[0], s, f), c.fillText(e[1], s, i * 1.2 + f)) : (X(c, e[0], s, f, 0, -1, 0), X(c, e[0], s, f, 0, 1, 0), X(c, e[0], s, f, -1, 0, 0), X(c, e[0], s, f, 1, 0, 0), X(c, e[1], s, i * 1.2 + f, 0, -1, 0), X(c, e[1], s, i * 1.2 + f, 0, 1, 0), X(c, e[1], s, i * 1.2 + f, -1, 0, 0), X(c, e[1], s, i * 1.2 + f, 1, 0, 0), c.fillStyle = a, c.strokeStyle = "black", c.strokeText(e[0], s, 0 + f), c.fillText(e[0], s, f), c.strokeText(e[1], s, i * 1.2 + f), c.fillText(e[1], s, i * 1.2 + f));
  }
  /**
   * Refreshes the display (when player uses /showname)
   */
  refresh(r) {
    this.update(
      r.objecttype === r.constructor.TYPE_MOB || r.objecttype === r.constructor.TYPE_NPC_ABR || r.objecttype === r.constructor.TYPE_NPC_BIONIC || r.objecttype === r.constructor.TYPE_DISGUISED ? r.display.STYLE.MOB : r.objecttype === r.constructor.TYPE_NPC || r.objecttype === r.constructor.TYPE_NPC2 ? r.display.STYLE.NPC : r.objecttype === r.constructor.TYPE_ITEM ? r.display.STYLE.ITEM : r.objecttype === r.constructor.TYPE_PC && r.isAdmin ? r.display.STYLE.ADMIN : r.display.STYLE.DEFAULT
    );
  }
  /**
   * Rendering GUI
   */
  render(r) {
    if (this.gifEmblem) {
      const s = Date.now(), f = this.gifEmblem.currentFrame || 0, l = this.gifEmblem.frameDelays ? this.gifEmblem.frameDelays[f] : 100;
      if (s - this.gifEmblem.lastFrameChange >= l) {
        this.gifEmblem.lastFrameChange = s;
        const h = this.gifEmblem.frameWidth, t = this.gifEmblem.frameHeight, a = this.gifEmblem.framesPerRow || Math.floor(this.gifEmblem.width / h), d = this.gifEmblem.frameCount || a * Math.floor(this.gifEmblem.height / t);
        this.gifEmblem.currentFrame = (this.gifEmblem.currentFrame + 1) % d;
        const v = this.gifEmblem.currentFrame % a, y = Math.floor(this.gifEmblem.currentFrame / a);
        this.ctx.save(), this.ctx.setTransform(1, 0, 0, 1, 0, 0), this.ctx.clearRect(0, 5 * Z, 24 * Z, 24 * Z), this.ctx.restore(), this.ctx.drawImage(this.gifEmblem, v * h, y * t, h, t, 0, 5, 24, 24);
      }
    }
    const e = this.canvas;
    Q[0] = 0, Q[1] = -0.5, Q[2] = 0, Q[3] = 1, J[0] = window.innerWidth / 2, J[1] = window.innerHeight / 2, e1.transformMat4(Q, Q, r);
    const i = Q[3] === 0 ? 1 : 1 / Q[3];
    Q[0] = J[0] + Math.round(J[0] * (Q[0] * i)), Q[1] = J[1] - Math.round(J[1] * (Q[1] * i)), e.style.top = (Q[1] + 13 | 0) + "px", e.style.left = (Q[0] - e.width / Z / 2 | 0) + "px", e.style.width = e.width / Z + "px", e.style.height = e.height / Z + "px", u.append(e);
  }
}
function s1() {
  this.display = new c1();
}
function l1() {
  const n = {};
  return s1.call(n), n.display;
}
export {
  l1 as createNameplate
};
