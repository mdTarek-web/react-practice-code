import React from 'react'
import PropTypes from 'prop-types';

const User = (props) => {
  return (
    <div>
        {/* <h1>{props.userName}</h1>
        <h3>{props.userId}</h3> */}
        <h1>{props.user.id}</h1>
        <h3>{props.user.name}</h3>
    </div>
  );
};

User.propTypes = {
    // userName : PropTypes.string,
    // userId : PropTypes.number,
     user: PropTypes.shape({
        id: PropTypes.number,
        name: PropTypes.string,
     }),

};

// User.defaultProps = {
//     userName: "default name",
//     userId: 110,
// }
export default User

//49