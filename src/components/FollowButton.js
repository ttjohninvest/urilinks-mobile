import React, { useState } from 'react';
import { connect } from "react-redux";
import { startAddFollower } from "../actions/following";


function decrypt(text, key) {
    if(text === null) return null
    return String.fromCharCode(...text.match(/.{1,2}/g)
        .map((e, i) => 
            parseInt(e, 16) ^ key.charCodeAt(i % key.length) % 255)
    );
}

const FollowButton = (props) => {
  const [isFollowed, setIsFollowed] = useState(false);
  //const textToCopy = "text being copied to the clipboard";
    const params = new URLSearchParams(window.location.search);
    const id2 = params.get("id2");
    const id = params.get("id");
     const z10 = params.get("z10");
     const z12 = params.get("z12");
     const isFollowing = params.get("isFollowing");
     const demonstration = params.get("demonstation");
    
     console.log("FollowButton, isFollowing="+isFollowing)


     let theemail
     let theemail2 

     if(!!z10 && !!z12) {
       theemail = decrypt(z10, "125434") 
       theemail2 = decrypt(z12, "125434") 
     } else {
       theemail = ""
       theemail2 = ""
     }
     


    const isMobile = () => {
    const regex =
      /Mobi|Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;
    return regex.test(navigator.userAgent);
  };

  const handleFollow = () => {
    try {
      if(theemail==="" || theemail2 === "") {
        alert("Please try again.")
        return
      }
      //alert(props.gud.gud.email)
      console.log("before call to startAddFollower="+id+", "+id2)
      if(isFollowed === false) { //so can not press multiple times, protects db from duplicates being stored
     
      //startAddFollower(id2,id,{email:theemail},{email:z12}) //id2 is the follower
      startAddFollower(id2,id,{email:theemail},{email:theemail2}) //id is the one being followed
     
      console.log("after call to startAddFollower="+id+", "+id2)
      setIsFollowed(true);
      //setTimeout(() => setIsFollowed(false), 2000); // Reset after 2 seconds
      }
    } catch (err) {
      console.error('Failed to Follow:', err);
    }
  };

  return (
    <div className="margin-left-11 tw-mt-[1rem] tw-mt-[1rem]">
    <button 
    //className={`ib pointereventsnone- height48- width400 margin-top-and-bottom button-2w ${isMobile() === false ? "" : "width295 margin-top-1"} ${new URLSearchParams(window.location.search).get("hideColumn1") === 1?"tw-pointer-events-none":"tw-pointer-events-auto"}`}
    className={`ib width400 margin-top-and-bottom button-2 ${isMobile() === false ? "" : "width295 margin-top-1"} ${props.demonstration && props.demonstration === "yes"?"pointereventsnone":"pointereventsauto"}`}
   
    title="Press to follow."
    //disabled={props.demonstration?props.demonstration==="yes"?true:false:false}
    onClick={handleFollow}>
     
    {`${isFollowed || isFollowing==="following"?"Followed":"Follow "+props.displayName }`}
    </button>
    </div>
  );
};

//export default FollowButton;
const mapStateToProps = (state) => ({
  
  gud: state.gud,
  
});//
export default connect(mapStateToProps, undefined)(FollowButton);