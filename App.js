
/*


    <div id="parent">
        <div id="child1">
            <h1>In H1 Tag child 1</h1>
            <h2>In H2 Tag child 2</h2>
        </div>

         <div id="child2">
             <h1>In H1 Tag child 1</h1>
            <h2>In H2 Tag child 2</h2>
        </div>
    </div>


*/

// 1st -> tag name
// 2nd -> attribute
// 3rd -> childer or innerContent

const parent=React.createElement(
    "div",
    {id:"parent"},
    [
        React.createElement(
        "div",
        {id:"child1"},
        [
            React.createElement(
            "h1",
            {childone:"h1One"},
            "I am in H1 tag of child 1"
        ),
        React.createElement(
            "h2",
          {childone:"h2Two"},
            "I am in H2 tag of child 1"
        )
        ]
    ),
    React.createElement(
        "div",
        {id:"child2"},
        [
            React.createElement(
            "h1",
            {childtwo:"h1One"},
            "I am in H1 tag of child 2"
        ),
        React.createElement(
            "h2",
          {childtwo:"h2Two"},
            "2 am in H1 tag of child 2"
        )
        ]
    )
    ]

)



const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);