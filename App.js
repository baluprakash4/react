/**
 *
 *
 * <div id="parent">
 *      <div id="Child">
 *          <h1> I am H1 </h1>
 *      <div>
 * <div>
 */

const heading = React.createElement("div", { id: "parent" }, [
  React.createElement("div", { id: "child" }, [
    React.createElement("h1", {}, "Hello World From React"),
    React.createElement("h2", {}, "siblings"),
  ]),
  React.createElement("div", { id: "child" }, [
    React.createElement("h1", {}, "Hello World From React"),
    React.createElement("h2", {}, "siblings"),
  ]),
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(heading);
