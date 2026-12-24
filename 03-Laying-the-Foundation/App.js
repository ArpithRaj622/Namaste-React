import React from "react";
import ReactDOM from "react-dom/client";

// React.createElement => Object => HTMLElement(render)
// const heading = React.createElement("h1", {id: "heading"}, "Namaste React");
// console.log(heading);

// JSX - is not HTML in JS
// HTML like syntax
// JSX (transpiled before it reaches the JS) by Parcel - Babel
// JSX => Babel transpiles => React.createElement => Object => HTMLElement(render)
// JSX attributes uses camel casing
const jsxHeading = (
    <h1 className="head">
        Namaste React using JSX
    </h1>
);

console.log(jsxHeading);

// React Component
    // Class Based Component (old way)
    // Functional Component (new way)

const SubHeading = () => (
    <h2>Hello World!</h2>
);
const number = 6000;

// React Functional Component - always create using first letter capital
const HeadingComponent = () => (
    <div>
        <h1 className="heading">
            Namaste React Functional Component
        </h1>
        <SubHeading /> {/* Component Composition */}
        <h3>{number}</h3>
        {jsxHeading}
    </div>
);



    

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<HeadingComponent />);