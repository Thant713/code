/* Reusable SVG helpers for PHYS 215 lessons.
   Plain globals, no modules, so lessons work over file:// */

var SVGKit = (function () {
  var NS = "http://www.w3.org/2000/svg";

  function tag(parent, name, attrs) {
    var n = document.createElementNS(NS, name);
    if (attrs)
      for (var k in attrs)
        if (Object.prototype.hasOwnProperty.call(attrs, k))
          n.setAttribute(k, attrs[k]);
    parent.appendChild(n);
    return n;
  }

  function text(parent, str, attrs) {
    var n = tag(parent, "text", attrs);
    n.textContent = str;
    return n;
  }

  /* math (x right, y up) -> svg (x right, y down) */
  function mapper(svg, ox, oy, s) {
    return {
      s: s,
      X: function (x) {
        return ox + x * s;
      },
      Y: function (y) {
        return oy - y * s;
      },
      PX: function (px) {
        return ox + px;
      },
      PY: function (py) {
        return oy - py;
      },
      unX: function (sx) {
        return (sx - ox) / s;
      },
      unY: function (sy) {
        return (oy - sy) / s;
      },
    };
  }

  function marker(svg, id, color) {
    if (document.getElementById(id)) return id;
    var defs = svg.querySelector("defs");
    if (!defs) defs = tag(svg, "defs", {});
    var m = tag(defs, "marker", {
      id: id,
      viewBox: "0 0 10 10",
      refX: 8.5,
      refY: 5,
      markerWidth: 6,
      markerHeight: 6,
      orient: "auto-start-reverse",
    });
    tag(m, "path", { d: "M0,1 L9,5 L0,9 z", fill: color });
    return id;
  }

  /* segment with an arrowhead at the far end */
  function arrow(svg, parent, id, color, width) {
    return tag(parent, "line", {
      stroke: color,
      "stroke-width": width || 2.5,
      "marker-end": "url(#" + marker(svg, id, color) + ")",
    });
  }

  function seg(line, m, x1, y1, x2, y2) {
    line.setAttribute("x1", m.X(x1));
    line.setAttribute("y1", m.Y(y1));
    line.setAttribute("x2", m.X(x2));
    line.setAttribute("y2", m.Y(y2));
  }

  function dot(svg, parent, m, x, y, r, fill, extra) {
    var a = { cx: m.X(x), cy: m.Y(y), r: r, fill: fill };
    if (extra) for (var k in extra) a[k] = extra[k];
    return tag(parent, "circle", a);
  }

  /* the one marked angle, drawn as an arc from angle a to angle b (math degrees) */
  function arcPath(m, r, a, b) {
    function p(deg) {
      return [
        m.PX(r * Math.cos((deg * Math.PI) / 180)),
        m.PY(r * Math.sin((deg * Math.PI) / 180)),
      ];
    }
    var s = p(a),
      e = p(b);
    var large = Math.abs(b - a) > 180 ? 1 : 0;
    var sweep = b > a ? 0 : 1;
    return (
      "M" +
      s[0] +
      "," +
      s[1] +
      " A" +
      r +
      "," +
      r +
      " 0 " +
      large +
      " " +
      sweep +
      " " +
      e[0] +
      "," +
      e[1]
    );
  }

  /* label pushed off the side's midpoint, perpendicular to the side */
  function sideLabel(m, x1, y1, x2, y2, off) {
    var mx = (m.X(x1) + m.X(x2)) / 2,
      my = (m.Y(y1) + m.Y(y2)) / 2;
    var dx = m.X(x2) - m.X(x1),
      dy = m.Y(y2) - m.Y(y1);
    var len = Math.hypot(dx, dy) || 1;
    var px = -dy / len,
      py = dx / len;
    return {
      x: mx + px * off,
      y: my + py * off,
      ang: (Math.atan2(py, px) * 180) / Math.PI,
    };
  }

  /* axes with i and j on the positive ends */
  function axes(svg, parent, m, reach, opts) {
    opts = opts || {};
    var c = opts.color || "#8a8a8a";
    var id = opts.markerId || "sk-axis";
    el2(
      svg,
      tag(parent, "line", {
        x1: m.X(-reach),
        y1: m.Y(0),
        x2: m.X(reach),
        y2: m.Y(0),
        stroke: c,
        "stroke-width": 1.4,
        "marker-end": "url(#" + marker(svg, id, c) + ")",
      }),
    );
    el2(
      svg,
      tag(parent, "line", {
        x1: m.X(0),
        y1: m.Y(reach),
        x2: m.X(0),
        y2: m.Y(-reach),
        stroke: c,
        "stroke-width": 1.4,
        "marker-end": "url(#" + marker(svg, id, c) + ")",
      }),
    );
    var fs = opts.fs || 12;
    text(parent, opts.xLab || "+x", {
      x: m.X(reach) + 6,
      y: m.Y(0) + 4,
      "font-size": fs,
      fill: "#6b6b6b",
      "font-family": "monospace",
    });
    text(parent, opts.yLab || "+y", {
      x: m.X(0) + 7,
      y: m.Y(-reach) - 4,
      "font-size": fs,
      fill: "#6b6b6b",
      "font-family": "monospace",
    });
    if (opts.negLabels) {
      text(parent, "-x", {
        x: m.X(-reach) - 5,
        y: m.Y(0) + 4,
        "font-size": fs,
        fill: "#a8a29a",
        "font-family": "monospace",
        "text-anchor": "end",
      });
      text(parent, "-y", {
        x: m.X(0) + 7,
        y: m.Y(reach) + 4,
        "font-size": fs,
        fill: "#a8a29a",
        "font-family": "monospace",
      });
    }
  }

  function el2(svg, n) {
    return n;
  }

  /* right-angle corner marker at vertex (x,y) opening toward (dx,dy) */
  function rightAngle(m, x, y, sx, sy, size) {
    var a = size || 10;
    var px = m.X(x),
      py = m.Y(y);
    var cx = px + sx * a,
      cy = py + sy * a;
    return "M" + cx + "," + py + " L" + cx + "," + cy + " L" + px + "," + cy;
  }


  return {
    tag: tag,
    text: text,
    mapper: mapper,
    marker: marker,
    arrow: arrow,
    seg: seg,
    dot: dot,
    arcPath: arcPath,
    sideLabel: sideLabel,
    axes: axes,
    rightAngle: rightAngle,
  };
})();
