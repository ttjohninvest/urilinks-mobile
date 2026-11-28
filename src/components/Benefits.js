import React,{useEffect} from "react";
import { addSettings } from "./../actions/settings";
import FileUpload from "./FileUpload";
import { combineReducers } from "redux";
import StorageSizes from './StorageSizes'

const useButtons = false; 

const Benefits = () => {
  useEffect(()=>{
    document.title="urilinks (usage page)"
  },[])
return (<div>
  <div
          className={`website-background-color ${
            useButtons === true ? "width30p" : "width30pt"
          } theHeight flexrowzc2 border-b-5 margin-left-n-19 font-roboto text-size-16 font-weight-500`}
          title="You are welcome to use this Internet Links Organizer Dashboard (Usage Page)" //"You are welcome to use Internet Links Management Tool to add, view, delete and share your urls with others"
        >
         
            
              <span>Internet Links Organizer Dashboard's Usage Page</span>
            
            
        </div>
 
  <div className="tw-flex tw-justify-center tw-mt-[1rem] tw-ml-[auto] tw-mr-[auto] tw-w-[90%]">
Internet Links Organizer Dashboard's Usage Page:<br />
-This tool is to help people manage their internet links. They can add, search, share them with others, delete<br />
  and view them by clicking on them. You may upload a bookmark file that is under 100kb. You may add them one by one.<br />
-a sharable link is provided so that you may share your content with others<br />
-your sharable link can be used in instagram, on your profile page.
-when saving bookmarks to chrome browser bookmarks, you will need to enter a file name so when they are imported<br />
  you will so your folder name be same as a menu item<br />
-the menu items are in ascii alphabetical order, numbers appear before letters<br />
-if you want a menu item to appear before another menu item, preceed the hashtag name with 1 or more zeros<br />
  two zeros will sort before one zero<br />
-links are not limited to commercial purposes<br />
-all users that have received the owner's webpage through the urilinks.com sharable link see updates immediately<br />
 after the owner makes changes to his or her webpage. The user of owner's shared link only need to refresh (a single press of key F5) the page<br />
-views show how many people clicked on the link<br />
-likes show how many people liked on the link<br />
-in the dropdown menu next to the search field, selecting views displays the most viewed first, next most viewed and so on.<br />
-in the dropdown menu next to the search field, selecting likes displays the most liked first, next most liked and so on.<br />
-search through link titles, hashtags or notes<br />
-easy grouping or regrouping of links by hashtag by adding or removing hashtags from the note sections<br />
-you can search through hashtags with the hash or without the hash<br />
-hashtags need to be entered in pascal case for example #TheCatIsFriendly so they will have spaces between words in the left menu pane.<br /> 
-the # hash is removed and spaces are added and presented in alphabetical order<br />
-put one or more zeros after the # to sort it to the top of the menu list in the left menu panel<br />
-also, you can enter another hashtag in the notes like this #abc #00000abc and the website is<br />
 accessible through menu items 00000abc or abc, if 00000abc is sorted in the first position, it will be at the top of the list<br />
-the more zeros added after the # will causes it to sort higher in the menu list in the left menu panel and menu item<br />
 serves as a reminder because it always appears on the top of the menu list<br />
-if you do a hashtag search with this, #0, as the search term, the menu items at the top of the menu list will appear in the results<br />
-when a link in the left sidebar is clicked, clickable link results will appear to the adjacent content area.<br />
-a link may be added one at a time through the "Add Link" button and appear in the left side menu pane<br />
-your google name and profile picture will appear at the top of your page<br />
-if you accidentally loose your data, please contact me and give me your userid at johmcg64@gmail.com or 775 559 5740<br />
 and I will restore your data from back up. You can obtain your user id from the user id in the title on your urilinks home page.
 It is the alpha numberic string that appears after the id=. Thank you.
-plans: [the free plan stores up to {StorageSizes.free} links], [The basic plan stores up to {StorageSizes.basic} links<br />
-for $4.99 per year], [the standard plan stores up to {StorageSizes.standard} links for $9.99 per year],<br />
-[the premium plan stores up to {StorageSizes.premium} links for $14.99 per year]<br />
-a plan may be upgraded at anytime; the new plan supersedes the old plan and the yearly pay cycle<br />
-renews on day of plan selection and yearly renewal and old plan is canceled<br />
-easy account deletion, no refunds<br />
<br />
-Please call my tech support line a 775 559 5740 if you need help.<br />
</div>

</div>)
};

export default Benefits;
