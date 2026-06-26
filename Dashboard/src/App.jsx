import {
useState
}

from "react";

import Dashboard
from "./components/Dashboard";

import Profile
from "./components/Profile";

import {
UserContext
}

from "./context/UserContext";

function App() {

const [

username,

setUsername

]

=

useState("");

const [

user,

setUser

]

=

useState("");

const [

page,

setPage

]

=

useState(
"login"
);

const login =
()=>{

if(
!username
)
return;

setUser(
username
);

setPage(
"dashboard"
);

};

return (

<UserContext.Provider

value={{
user
}}

>

<div>

{

page ===
"login"

?

(

<div
className=
"login"
>

<h1>

Study Planner

</h1>

<input

placeholder=
"Username"

value=
{
username
}

onChange=
{

(e)=>

setUsername(
e.target.value
)

}

/>

<button
onClick=
{
login
}
>

Login

</button>

</div>

)

:

(

<>

<div
className=
"nav"
>

<button

onClick=
{

()=>

setPage(
"dashboard"
)

}

>

Dashboard

</button>

<button

onClick=
{

()=>

setPage(
"profile"
)

}

>

Profile

</button>

</div>

{

page ===
"dashboard"

?

<Dashboard/>

:

<Profile/>

}

</>

)

}

</div>

</UserContext.Provider>

);

}

export default App;