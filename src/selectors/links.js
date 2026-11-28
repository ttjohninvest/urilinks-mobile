import moment from "moment";

// Get visible links

const removeHashTags = (text) => {
  let str = text.replace(/#\S+/g, "").trim();
  //console.log("str="+str)
  return str;
};

const getFilteredLinksArray = (links, { text, sortBy, startDate, endDate }) => {
  //console.log("links="+JSON.stringify(links))
  console.log("getFilteredLinksArray, text=" + text);
  console.log("selectors/getFilteredLinksArray(), TTTTTTTTTTTTTTTTTTTTTTTTTTTTTT sortBy=" + sortBy);

  let za = 0;
  let zb = 0;

  
  if (!!links === false) return []
  else if(links.length === 0) return []
  else {
    
    let isTextInDescription, isTextInNote, isTextInAds, isTextDate;

    let arr = links.filter((link) => {
      
          
          if (sortBy === "description") {

          // || sortBy==='date') {
          if (!!link.description === false) return false;
          isTextInDescription = !!link.description === true
            ? link.description.toLowerCase().includes(text.toLowerCase())
            : false;
          return isTextInDescription;

        } else if (sortBy === "hashtag") {



console.log("HASHTAG SEARCH TEXT =", text);
console.log("HASHTAG LINK NOTE =", link.note);
console.log(
  "HASHTAG MATCH =",
  !!link.note &&
    link.note.toLowerCase().includes(text.toLowerCase())
);


          //the user entered a hash tag, for example #project1
          if (!!link.note === false) return false;
          isTextInNote = !!link.note === true
            ? link.note.toLowerCase().includes(text.toLowerCase())
            : false;
          return isTextInNote;

        } else if (sortBy === "notetext") {
          if (!!link.note === false) return false;
          isTextInNote = !!link.note === true
            ? link.note.toLowerCase().includes(text.toLowerCase())
            : false;
          return isTextInNote;
        } else if (sortBy === "date") {
          
          //return true;
           if (!!link.description === false) return false;
          isTextDate = !!link.description === true
            ? link.description.toLowerCase().includes(text.toLowerCase())
            : false;
          return isTextDate;
        }
        
        
        else if (sortBy === "views") {
          
            return true //0 won't work for false here
          
        } else if (sortBy === "likes") {
          
            return true //0 won't work for false here
          
        } else if (sortBy === "star") {
          
            if (link.star === 1 ) return true //0 won't work for false here
            else return false
          
        } else if (sortBy === "ads") {
          
            //return true
              // || sortBy==='date') {
          if (!!link.addescription === false) return false;
          isTextInAds = !!link.addescription === true
             ? true //link.description.toLowerCase().includes(text.toLowerCase())
            : false;
          return isTextInAds;
          
        } else if (sortBy === "adsalpha") {
          
            //return true
              // || sortBy==='date') {
          if (!!link.addescription === false) return false;
          isTextInAds = !!link.addescription === true
             ? link.description.toLowerCase().includes(text.toLowerCase())
            : false;
          return isTextInAds;
          
        } else if (sortBy === "productsalpha") {

          console.log("PRODUCTS SEARCH TEXT =", text);
console.log("PRODUCT DESCRIPTION =", link.addescription);
console.log(
  "PRODUCT MATCH =",
  !!link.addescription &&
    link.addescription.toLowerCase().includes(text.toLowerCase())
);
          
             //return true
              // || sortBy==='date') {
          if (!!link.addescription === false) return false;
          isTextInAds = !!link.addescription === true
             ? link.addescription.toLowerCase().includes(text.toLowerCase())
            : false;
          return isTextInAds;
          
        } else if (sortBy === "showpublic") {
          
             //return true
              // || sortBy==='date') {
          if (!!link.description === false) return false;
          isTextInAds = !!link.description === true
             ? link.description.toLowerCase().includes(text.toLowerCase())
            : false;
          return isTextInAds;
          
        } else if (sortBy === "showprivate") {
          
             //return true
              // || sortBy==='date') {
          if (!!link.description === false) return false;
          isTextInAds = !!link.description === true
             ? link.description.toLowerCase().includes(text.toLowerCase())
            : false;
          return isTextInAds;
          
        }
        
        else return true;
      })

      let arr2 = arr.sort((a, b) => {
        if (sortBy === "description") {
          // return a.description.toLowerCase() > b.description.toLowerCase()
          //   ? 1
          //   : -1;
             if(a.description.toLowerCase() > b.description.toLowerCase()) return 1
            else return -1
        } else if (sortBy === "hashtag") { //the hashtag is in the note
        // a.note.toLowerCase() > b.note.toLowerCase()
        //     ? 1
        //     : -1;
             if(a.note.toLowerCase() > b.note.toLowerCase()) return 1
            else return -1
        } else if (sortBy === "notetext") {
          //  a.note.toLowerCase() > b.note.toLowerCase()
          //   ? 1
          //   : -1;
            if(a.note.toLowerCase() > b.note.toLowerCase()) return 1
            else return -1

        } else if (sortBy === "date") {
           
            if((a.createdAt/1000) > (b.createdAt/1000)) return -1
            else return 1
        } 
        
        else if (sortBy === "views") {

            return b.frequency - a.frequency

        } else if (sortBy === "likes") {

            return b.likes - a.likes

        } else if (sortBy === "star") {

            return true
            

        } else if (sortBy === "ads") {

            return true
            //   if(a.addescription.toLowerCase() > b.addescription.toLowerCase()) return 1
            // else return -1
            

        } else if (sortBy === "adsalpha") {

            
              if(a.addescription.toLowerCase() > b.addescription.toLowerCase()) return 1
            else return -1
            

        } else if (sortBy === "productsalpha") {

            
              if(a.addescription.toLowerCase() > b.addescription.toLowerCase()) return 1
            else return -1
            

        } else if (sortBy === "showpublic") {

            
              if(a.description.toLowerCase() > b.description.toLowerCase()) return 1
            else return -1
            

        } else if (sortBy === "showprivate") {

            
              if(a.description.toLowerCase() > b.description.toLowerCase()) return 1
            else return -1
            

        }
      })

      console.log("getFilteredLinksArray, links.length="+links.length)
      console.log("getFilteredLinksArray, arr2.length="+arr2.length)
      console.log("getFilteredLinksArray, links="+JSON.stringify(links))
      console.log("getFilteredLinksArray, arr2="+JSON.stringify(arr2))
      return arr2
    }
};



export default getFilteredLinksArray;
