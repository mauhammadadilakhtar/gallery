var imageArray = [
    "https://img.magnific.com/free-photo/amazing-tiger-nature-habitat-tiger-pose-golden-light-time_475641-1501.jpg?semt=ais_hybrid&w=740&q=80",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyCpqvkb66iJ4unSSZics-2kHvs-s0GHOgMmGd2p6cQg&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTu2GMZu9x3AkDJShpMSRv4zPs3BOQPafx9IWo2WStbTg&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSG0mmHafEG14pKP-3nRFtenTYZ9E23TbqMri0KZnEgmg&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlU65lMRtwjAJtK0Bww1nonBLOSzaeRT9QwJRT0Mh4Ug&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCxsOXBXZEwSOAucps7U1qCwqOPw1VWE-Im9LX4Tkgug&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHLe0Oq35dcpsv88jVDiRnQ3_IF4lHEDKPV-NVVaD9jA&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSD03LQiGmW4VOStD9rJuSEaasYzhqXmLCfiC5xrAkzKA&s=10"
]

var image = document.getElementById("galleryImage")
var nextButton = document.getElementById("nextBtn")
var preBtn = document.getElementById("preBtn")
var i=0; //starting

function NextBtn(){
    i=i+1
    console.log(image.src)
    image.src=imageArray[i]
    //last image show
    if(i==imageArray.length-1){
        nextButton.style.display="none"
        // nextButton.disabled=true
        // i=0
    }
    preBtn.style.display="inline"
}

function PreviousBtn(){
    i=i-1
    image.src=imageArray[i]
    // nextButton.disabled=false
     nextButton.style.display="inline"
    if(i==0){
        preBtn.style.display="none"

    }


}