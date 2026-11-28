import React, { useState, useEffect, useRef } from "react";
import { connect } from "react-redux";
import InfiniteScroll from "react-infinite-scroll-component";
import selectLinks from "../selectors/links";
import selectLinks2 from "../selectors/links2";
import selectLinksTotal from "../selectors/links-total";
import LinkListItem4 from "./LinkListItem4";
import { startRemoveLink, removeLink } from "../actions/links";
import { Link } from "react-router-dom";
import moment from "moment";
import FBShareButton from "./FBShareButton";
//import FBShareButton2 from "./FBShareButton2";
import MessengerButton from "./MessengerButton";
import LinkedInShareButton from "./LinkedInShareButton";
import XShareButton from "./XShareButton";
import LoadingPage from "./LoadingPage";
import printerImage from "../assets/images/printer_image.png";

const E = (props) => {
  // Store the full local data in state
  const [localData, setLocalData] = useState([]);
  // Store the data to be displayed
  const [data, setData] = useState([]);
  // Define the number of items to add per scroll
  const itemsPerPage = 3;
  // Use two indexes: one for tracking the current display index, another for the next batch
  const [currentIndex, setCurrentIndex] = useState(0);
  const [nextIndex, setNextIndex] = useState(itemsPerPage);

  // const [data, setData] = useState([
  //   'Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5',
  //   'Item 6', 'Item 7', 'Item 8', 'Item 9', 'Item 10'
  // ]);

  const myRef = useRef(null);

  useEffect(() => {
    const fetchData = async () => {
      setLocalData(props.links);
      setData(props.links.slice(0, itemsPerPage));

      setCurrentIndex(nextIndex);

      setNextIndex(nextIndex + itemsPerPage);
    };
    fetchData();
  }, []);

  const fetchMoreData = () => {
    // // Simulate API delay
    //setTimeout(() => {

    if (nextIndex >= localData.length) {
      return; // No more data to load
    }

    // Splice the next batch of items from the local array
    const newItems = localData.slice(currentIndex, nextIndex);
    setData((prevData) => [...prevData, ...newItems]);

    // Update the indexes for the next batch
    // setCurrentIndex(nextIndex);
    // setNextIndex(nextIndex + itemsPerPage);
    setCurrentIndex((prev) => prev + itemsPerPage);
    setNextIndex((prev) => prev + itemsPerPage);

    //},1000)
  };

  const storeScrollPosition = () => {
    window.localStorage.setItem("scrollPosition", window.scrollY);
    // window.localStorage.setItem("scrollY",window.scrollY)
    //you need to call dispatch(setSetit(false)) here////
  };

  const printIt = () => {
    var printContent = (document.getElementById("listid") || document.createElement("div")).innerHTML;
    var newWin = window.open("", "", "width=1000,height=600");
    if (!newWin) return; // The browser may block pop-up windows.

    //newWin.title = "urilinks list of links";
    newWin.document.write(
      "<html><head><title>list-of-links-urilinks.com</title></head><body>",
    );
    newWin.document.write(printContent);
    newWin.document.write("</body></html>");
    newWin.document.close();
    newWin.focus();
    newWin.print();
    newWin.close();
  };

  const handleCheckboxDelete = (event) => {
    console.log("bookmark id=" + event.target.value);
    //addIdToDelete(event.target.value)
    //console.log("bookmark ids="+localStorage.getItem('deleteData'))
    let result = confirm("Are you sure you want to delete?");
    if (result) {
      // User clicked OK, perform the deletion
      props.removeLink({ id: event.target.value });
      props.startRemoveLink({ id: event.target.value });
      //alert("Item deleted.");
    } else {
      // User clicked Cancel
      const deleteCheckbox = document.getElementById("delete%" + event.target.value);
      if (deleteCheckbox) deleteCheckbox.checked = false;
      alert("Deletion canceled.");
    }
  };

  return (
    <div>
      {/* <div
                  onClick={printIt}
                  className="tw-mt-[1rem]"
                  title="You may print this list to the printer."
                >
                  <img
                    src={printerImage}
                    width="32"
                    height="32"
                    className="cursor-pointer"
                    style={{ borderRadius: "50%" }}
                  />
                </div> */}
      <div id="listid"></div>
      <div
        id="scrollableDiv"
        style={{ height: "500px", overflow: "auto", border: "1px solid #ccc" }}
      >
        <InfiniteScroll
          dataLength={data.length}
          next={fetchMoreData}
          height={500}
          hasMore={nextIndex < localData.length}
          loader={<h4>Loading...</h4>} //<h4>Loading...</h4>
          endMessage={
            <p style={{ textAlign: "center" }}>
              <b>end of list</b>
            </p>
          }
          scrollableTarget="scrollableDiv"
        >
          {/*change data to data3 where data3 is the filtered list */}
          {data.map((link, index) => (
            <div>
              {
                //link.showpublic ===
                true && (
                  <div key={index}>
                    <div className="tw-mb-[1rem]">
                      <div className="tw-bg-[white]">
                        <div className="tw-flex tw-justify-between tw-flex-wrap tw-items-[left]">
                          <div className="">
                            <div className="tw-flex tw-flex-row tw-items-center border-green-">
                              <div
                                className={`${
                                  !!link.yturl ? "" : "margin-top-1"
                                }`}
                              >
                                <div className="tw-flex tw-flex-col">
                                  <div className={`flexrow4 border-green-`}>
                                    <div className="tw-mt-[0.4rem]">
                                      <img
                                        className=""
                                        width="20"
                                        height="20"
                                        src={link.faviconURL}
                                      />
                                    </div>
                                    <div>
                                      {
                                        //isityt(props.Url)
                                        !!link.yturl && (
                                          //true
                                          <a
                                            ref={myRef}
                                            className="tw-inline-block tw-no-underline tw-text-[1rem] tw-text-[white] tw-ml-[1rem] tw-mt-[1rem]"
                                            href={link.Url}
                                            //target="_self"
                                            target="_blank"
                                            title={
                                              "click to open the webpage: " +
                                              link.Url
                                            }
                                            onClick={storeScrollPosition}
                                          >
                                            <img
                                              className="tw-rounded-[10px] rem8- rem45-"
                                              src={link.yturl}
                                            />
                                          </a>
                                        )
                                      }
                                    </div>
                                    <div>
                                      <a
                                        ref={myRef}
                                        className={`ib nounderline text-size-5 text-color-db color-purple breakWord margin-left-11 ${
                                          !!link.yturl ? "" : "padding-top-n-hh"
                                        }`}
                                        href={link.Url}
                                        //target="_self"
                                        target="_blank"
                                        title={
                                          "click to open the webpage: " +
                                          link.Url
                                        }
                                        onClick={storeScrollPosition}
                                      >
                                        Show Page:{" "}
                                        {decodeURIComponent(link.description)}
                                      </a>
                                    </div>
                                    <div className="tw-mb-[0.8rem]">
                                      <div className="tw-flex tw-flex-row tw-items-center tw-flex-wrap">
                                        {props.signup.signup === true ? (
                                          <div>
                                            <Link
                                              className="tw-no-underline tw-text-[1rem] tw-inline-block tw-ml-[1rem] tw-pointer-events-auto"
                                              to={`/edit/${link.id}`}
                                            >
                                              <span className="tw-pr-[1rem] tw-text-[white] button-2w">
                                                edit or remove
                                              </span>
                                            </Link>
                                          </div>
                                        ) : (
                                          <div>
                                            <Link
                                              className="tw-no-underline tw-text-[1rem] tw-inline-block tw-ml-[1rem] tw-pointer-events-none"
                                              to={`/edit/${link.id}`}
                                            >
                                              <span className="tw-pr-[1rem] tw-text-[white] button-2w">
                                                edit or remove
                                              </span>
                                            </Link>
                                          </div>
                                        )}
                                        {props.signup.signup === true ? (
                                          <div>
                                            <span className="tw-pr-[1rem] tw-inline-block tw-ml-[1rem] tw-text-[white] tw-pointer-events-auto">
                                              <input
                                                type="checkbox"
                                                id={"delete%" + link.id}
                                                name={"delete%" + link.id}
                                                value={link.id}
                                                onChange={handleCheckboxDelete}
                                                title="remove bookmark"
                                                className="cb1 cursor-pointer"
                                              />
                                              <label
                                                htmlFor={"delete%" + link.id}
                                              />
                                            </span>
                                          </div>
                                        ) : (
                                          <div>
                                            <span className="tw-pr-[1rem] tw-inline-block tw-ml-[1rem] tw-text-[white] tw-pointer-events-none">
                                              <input
                                                type="checkbox"
                                                id={"delete%" + link.id}
                                                name={"delete%" + link.id}
                                                value={link.id}
                                                onChange={handleCheckboxDelete}
                                                title="remove bookmark"
                                                className="cb1 cursor-pointer"
                                              />
                                              <label
                                                htmlFor={"delete%" + link.id}
                                              />
                                            </span>
                                          </div>
                                        )}
                                      </div>
                                    </div>
                                  </div>

                                  {/* <div>
                    <span
                      className="tw-inline-block tw-ml-[1rem]"
                      title="click the following link to see an index of clickable urls on the page."
                    >
                      PAGE URLS SOURCE:
                      <br />
                      <span
                        onClick={() => getUrlsList(props.Url, props.id)}
                        className="tw-inline-block cursor-pointer tw-ml-[1rem] color1-  tw-text-[white]"
                        title="click to see the clickable page urls from the above page"
                      >
                        Show List: {decodeURIComponent(props.Url)}
                        
                      </span>
                    </span>
                  </div>  */}
                                </div>

                                <ol id={"uldata" + link.id} start="0"></ol>
                              </div>
                            </div>
                          </div>
                          {/* <div className="">
            <h3 className="">
              <Link className="tw-no-underline  tw-text-[1rem]" to={`/edit/${props.id}`}>
               
                  <span className="tw-pr-[1rem] tw-inline-block tw-ml-[1rem] tw-pb-[1rem] tw-text-[white] button-2w">
                    edit or remove
                  </span>
                  
               
              </Link>
              <span className="tw-pr-[1rem] tw-inline-block tw-ml-[1rem] tw-pb-[1rem] tw-text-[white]">
                   <input type="checkbox" id={"delete%"+props.id} name={"delete%"+props.id} value={props.id} onChange={handleCheckboxDelete} title="remove bookmark" className="cb1 cursor-pointer" />
                   <label htmlFor={"delete%"+props.id} />
                  </span>
            </h3>
          </div> */}
                        </div>

                        <div className="italicText list-item__sub-title- tw-pl-[0.5rem] tw-text-[0.8rem] tw-text-[white] tw-ml-[1.2rem]">
                          Link saved on:{" "}
                          {moment(link.createdAt).format(
                            "MMMM Do, YYYY, h:mm:ss a",
                          )}
                        </div>
                      </div>
                      <div className="tw-text-[1rem] tw-font-normal tw-bg-[white] tw-pb-[1rem] tw-pl-[1rem]  tw-text-[#13253b] tw-text-[1rem] margin-left-11p-">
                        {link.note}
                      </div>
                      <div className="tw-flex tw-flex-row tw-items-center tw-justify-between tw-flex-wrap">
                        <FBShareButton url={link.Url} />

                        <MessengerButton />
                        <LinkedInShareButton url={link.Url} />
                        {/* <AddToAny /> */}

                        <XShareButton url={link.Url} />
                      </div>
                    </div>
                  </div>
                )
              }
            </div>
          ))}
        </InfiniteScroll>
      </div>
    </div>
  );
};

//export default E;

//export default MyInfiniteScroll;

const mapStateToProps = (state) => {
  const visibleLinks = selectLinks(state.links, state.filters);
  const visibleLinks2 = selectLinks2(state.links2, state.filters);

  return {
    linkCount: visibleLinks.length,
    linkCount2: visibleLinks2.length,
    linksTotal: selectLinksTotal(visibleLinks),
    linksTotal2: selectLinksTotal(visibleLinks2),
    signup: state.signup,
    links: selectLinks(state.links, state.filters),
    links2: selectLinks(state.links2, state.filters),
  };
};

// const mapStateToProps = (state) => {
//   return {
//     links: selectLinks(state.links, state.filters),
//   };
// };

export default connect(mapStateToProps)(E);
