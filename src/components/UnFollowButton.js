import React, { useState } from 'react';
import { connect } from "react-redux";
import { startDeleteFollowing } from "../actions/following";
import firebase from "firebase/app";


function decrypt(text, key) {
    if(text === null) return null
    return String.fromCharCode(...text.match(/.{1,2}/g)
        .map((e, i) => 
            parseInt(e, 16) ^ key.charCodeAt(i % key.length) % 255)
    );
}

const UnFollowButton = (props) => {
  const [isUnFollowing, setIsUnFollowing] = useState(false);
  //const textToCopy = "text being copied to the clipboard";
    const params = new URLSearchParams(window.location.search);
    
    const x = params.get("x");
    
    const id2 = params.get("id2");
    const dn2 = params.get("dn2");
    const id = params.get("id");
    const dn = params.get("dn");
     const z10 = params.get("z10");
     const z12 = params.get("z12");
     const isUnFollowed = params.get("isFollowed");
    
     console.log("UnFollowButton, isUnFollowed="+isUnFollowed)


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

  const handleUnFollow = () => {
    try {
    
      //alert(props.gud.gud.email)
      console.log("before call to startDeleteFollowing="+id+", "+id2)
      if(isUnFollowing === false) { //so can not press multiple times, protects db from duplicates being stored
     
      
      //startAddFollower(id2,id,{email:theemail},{email:theemail2}) //id is the one being followed
      Promise.resolve(startDeleteFollowing(id2,dn2,id,dn)).then((val)=>{
        //alert(val)
        setIsUnFollowing(true)
      }).catch((error)=>{
        console.log("Unfollowing failed error, error="+error)
      })
     
      console.log("after call to startDeleteFollowing="+id+", "+id2)
      setIsUnFollowing(true);
      //setTimeout(() => setIsFollowed(false), 2000); // Reset after 2 seconds
      }
    } catch (err) {
      console.error('Failed to UnFollow:', err);
    }
  };

  return (
    <div className="margin-left-11 tw-mt-[1rem] ">
    <button 
    //className={`button-2 width400 ${isMobile() === false ? "" : ""} ${new URLSearchParams(window.location.search).get("hideColumn1") === 1?"tw-pointer-events-none":"tw-pointer-events-auto"}`}
    className={`button-2 width400 ${isMobile() === false ? "" : ""} ${props.demonstration && props.demonstration === "yes"?"pointereventsnone":"pointereventsauto"}`}
    // className={`button-2 width400 ${isMobile() === false ? "" : ""} ${!firebase.auth().currentUser ||
    //                                     new URLSearchParams(
    //                                       window.location.search,
    //                                     ).get("x") === "readonly"?"pointereventsnone":"pointereventsauto"}`}
    
    
    title="Press to unfollow."
    //disabled={props.demonstration?props.demonstration==="yes"?true:false:false}
    //disabled={new URLSearchParams(window.location.search)get("hideColumn1") === 1?"tw-pointer-events-none":"tw-pointer-events-auto"}
    onClick={handleUnFollow}>
     
    {`${!!isUnFollowed || isUnFollowing===true?"UnFollowed":"UnFollow "+props.displayName }`}
    </button>
    </div>
  );
};

//export default FollowButton;
const mapStateToProps = (state) => ({
  
  gud: state.gud,
  
});//
export default connect(mapStateToProps, undefined)(UnFollowButton);