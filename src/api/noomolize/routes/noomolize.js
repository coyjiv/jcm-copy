"use strict";

// With a dedicated secret, the controller performs a constant-time comparison.
const auth = process.env.NOOMOLIZE_BRIDGE_TOKEN ? false : {strategies:["content-api-token"]};

module.exports = {
  routes: [
    ...["catalog","commit","metadata"].map(action => ({
      method: action === "catalog" ? "GET" : "POST", path: "/noomolize/media/"+action,
      handler: "noomolize."+action, config:{ auth },
    })),
    {
      method: "GET",
      path: "/noomolize/schema",
      handler: "noomolize.schema",
      config: { auth },
    },
  ],
};
