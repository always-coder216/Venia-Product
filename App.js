// <div id="parent">
// <div id="child1">
// <h1>i amhjj</h1>
//<h2>dvfbgf</h2>
// </div>
//<div id="child2">
// <h1>dgfdgb</h1>
//<h2>xgdfnbdnd</h2>
// </div>
// </div>

const heading = React.createElement("div", { id: "parent" }, [
  React.createElement("div", { id: "child1" }, [
    React.createElement("h1", {}, "i am h1 tag"),
    React.createElement("h2", {}, "i am h2 tag"),
  ]),
  React.createElement("div", { id: "child2" }, [
    React.createElement("h1", {}, "i am h1 tag"),
    React.createElement("h2", {}, "i am h2 tag"),
  ]),
]);
console.log(heading);
const domNode = document.getElementById("root");
const roots = ReactDOM.createRoot(domNode);
roots.render(heading);
