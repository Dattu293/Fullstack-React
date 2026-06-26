import {
useContext
}

from "react";

import {
UserContext
}

from "../context/UserContext";

function Profile() {

const {

user

}

=

useContext(
UserContext
);

return (

<div
className=
"profile"
>

<h2>
Profile
</h2>

<h3>
Welcome
</h3>

<h1>
{user}
</h1>

</div>

);

}

export default Profile;