/* Reusable x-against-t plot for PHYS 215 kinematics lessons.
   Draws a grid, a curve f(t), marked sample points, and a tangent segment at a
   chosen t. The tangent slope IS the instantaneous velocity, so the component
   keeps the two in sync and the lesson never has to redraw the figure.

   Mapper is independent per axis (x and t have different units and scales).
   Tangent segment length is chosen so it is always legible regardless of slope. */

var Plot = (function () {
  var NS = "http://www.w3.org/2000/svg";

  function el(name, attrs) {
    var n = document.createElementNS(NS, name);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  }

  /* px per metre on the x (vertical) axis, px per second on the t axis */
  function mapper(svg, o) {
    var ox = o.ox,
      oy = o.oy,
      sy = o.sy,
      st = o.st;
    return {
      ox: ox,
      oy: oy,
      sy: sy,
      st: st,
      /* x is plotted upward, so screen y decreases as x grows */
      X: function (x) {
        return ox - x * sy;
      },
      /* t runs left to right, so screen x grows as t grows */
      Y: function (t) {
        return oy + t * st;
      },
      PX: function (px) {
        return ox + px;
      },
      PY: function (py) {
        return oy - py;
      },
    };
  }

  function defsArrow(svg, id, color) {
    var d = el("defs", {});
    var mk = el("marker", {
      id: id,
      viewBox: "0 0 10 10",
      refX: "9",
      refY: "5",
      markerWidth: "6",
      markerHeight: "6",
      orient: "auto-start-reverse",
    });
    mk.appendChild(
      el("path", { d: "M0,0 L10,5 L0,10 z", fill: color, stroke: "none" }),
    );
    d.appendChild(mk);
    svg.appendChild(d);
    return id;
  }

  /* grid + axes + tick labels. xMin..xMax are metres, tMin..tMax seconds.
     L and R are the left/right screen edges of the plot, T and B top/bottom. */
  function frame(svg, m, o) {
    var g = el("g", {});
    var L = m.Y(o.tMin),
      R = m.Y(o.tMax),
      T = m.X(o.xMax),
      B = m.X(o.xMin);

    for (var x = o.xMin; x <= o.xMax + 1e-9; x += o.xStep) {
      g.appendChild(
        el("line", {
          x1: L,
          y1: m.X(x),
          x2: R,
          y2: m.X(x),
          stroke: x === 0 ? "#b9b2a7" : "#eeebe3",
          "stroke-width": x === 0 ? 1.4 : 1,
        }),
      );
      var tx = el("text", {
        x: m.X(x),
        y: B + 15,
        "text-anchor": "middle",
        "font-size": "11",
        fill: "#8a8578",
        "font-family": "monospace",
      });
      tx.textContent = String(x);
      g.appendChild(tx);
    }

    for (var t = o.tMin; t <= o.tMax + 1e-9; t += o.tStep) {
      g.appendChild(
        el("line", {
          x1: m.Y(t),
          y1: T,
          x2: m.Y(t),
          y2: B,
          stroke: t === 0 ? "#b9b2a7" : "#eeebe3",
          "stroke-width": t === 0 ? 1.4 : 1,
        }),
      );
      var tt = el("text", {
        x: m.Y(t),
        y: B + 30,
        "text-anchor": "middle",
        "font-size": "11",
        fill: "#8a8578",
        "font-family": "monospace",
      });
      tt.textContent = String(t);
      g.appendChild(tt);
    }

    var ax = el("text", {
      x: L - 8,
      y: m.X(0) + 4,
      "font-size": "12",
      fill: "#6b6b6b",
      "font-family": "monospace",
      "text-anchor": "end",
    });
    ax.textContent = "x (m)";
    g.appendChild(ax);

    var at = el("text", {
      x: R + 10,
      y: B + 12,
      "font-size": "12",
      fill: "#6b6b6b",
      "font-family": "monospace",
    });
    at.textContent = "t (s)";
    g.appendChild(at);

    svg.appendChild(g);
  }

  /* the curve itself, sampled finely */
  function curve(svg, m, f, o) {
    var d = "";
    var n = o.samples || 240;
    for (var i = 0; i <= n; i++) {
      var t = o.tMin + ((o.tMax - o.tMin) * i) / n;
      d += (i === 0 ? "M" : "L") + m.Y(t) + "," + m.X(f(t));
    }
    svg.appendChild(
      el("path", {
        d: d,
        fill: "none",
        stroke: o.color || "#1f5fa8",
        "stroke-width": o.width || 3,
        "stroke-linecap": "round",
      }),
    );
  }

  /* filled dot on the curve */
  function point(svg, m, t, x, color, r) {
    svg.appendChild(
      el("circle", {
        cx: m.Y(t),
        cy: m.X(x),
        r: r || 4.5,
        fill: color || "#1f5fa8",
        stroke: "#fff",
        "stroke-width": 1.6,
      }),
    );
  }

  function label(svg, m, t, x, str, o) {
    o = o || {};
    var n = el("text", {
      x: m.Y(t) + (o.dx || 8),
      y: m.X(x) + (o.dy || -8),
      "font-size": o.size || 12,
      fill: o.color || "#1a1a1a",
      "font-family": "monospace",
      "text-anchor": o.anchor || "start",
    });
    n.textContent = str;
    svg.appendChild(n);
    return n;
  }

  /* tangent segment at t0, slope = dx/dt in m/s.
     Screen slope is (sy/st) * slope because x is inverted on the vertical axis.
     Drawn at a fixed pixel length so steep slopes stay inside the box. */
  function tangent(svg, m, t0, x0, slope, o) {
    o = o || {};
    var len = o.len || 110;
    var back = o.back == null ? 0.42 : o.back;
    /* SVG y grows downward, so screen slope is the negative of the unit slope */
    var screenSlope = -(m.sy / m.st) * slope;
    var ang = Math.atan(screenSlope);
    var px = m.Y(t0),
      py = m.X(x0);
    var ax = px - len * back * Math.cos(ang);
    var ay = py - len * back * Math.sin(ang);
    var bx = px + len * (1 - back) * Math.cos(ang);
    var by = py + len * (1 - back) * Math.sin(ang);
    var id = o.markerId || "pl-tan";
    defsArrow(svg, id, o.color || "#b8860b");
    svg.appendChild(
      el("line", {
        x1: ax,
        y1: ay,
        x2: bx,
        y2: by,
        stroke: o.color || "#b8860b",
        "stroke-width": o.width || 2.2,
        "stroke-dasharray": o.dash || "6 4",
        "marker-end": "url(#" + id + ")",
      }),
    );
    return { ax: ax, ay: ay, bx: bx, by: by };
  }

  /* dashed drop-lines from a point on the curve down to both axes */
  function drops(svg, m, t, x, color) {
    var c = color || "#b9b2a7";
    svg.appendChild(
      el("line", {
        x1: m.Y(t),
        y1: m.X(x),
        x2: m.Y(t),
        y2: m.X(0),
        stroke: c,
        "stroke-width": 1,
        "stroke-dasharray": "3 3",
      }),
    );
    svg.appendChild(
      el("line", {
        x1: m.Y(t),
        y1: m.X(x),
        x2: m.X(0),
        y2: m.X(x),
        stroke: c,
        "stroke-width": 1,
        "stroke-dasharray": "3 3",
      }),
    );
  }

  /* horizontal segment between two times at fixed x, used for displacement */
  function between(svg, m, tA, xA, tB, xB, color) {
    return svg.appendChild(
      el("line", {
        x1: m.Y(tA),
        y1: m.X(xA),
        x2: m.Y(tB),
        y2: m.X(xB),
        stroke: color || "#c0392b",
        "stroke-width": 3,
        "marker-end": "url(#pl-btw)",
      }),
    );
  }

  return {
    mapper: mapper,
    frame: frame,
    curve: curve,
    point: point,
    label: label,
    tangent: tangent,
    drops: drops,
    between: between,
    defsArrow: defsArrow,
    el: el,
  };
})();
