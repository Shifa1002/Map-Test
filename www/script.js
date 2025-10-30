window.onload = () => {
  const output = document.getElementById('location');
  output.innerText = "Fetching your location...";

  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude.toFixed(6);
        const long = position.coords.longitude.toFixed(6);
        output.innerText = `Latitude: ${lat}, Longitude: ${long}`;
      },
      (error) => {
        switch(error.code) {
          case error.PERMISSION_DENIED:
            output.innerText = "User denied the request for Geolocation.";
            break;
          case error.POSITION_UNAVAILABLE:
            output.innerText = "Location information is unavailable.";
            break;
          case error.TIMEOUT:
            output.innerText = "The request to get user location timed out.";
            break;
          default:
            output.innerText = "An unknown error occurred.";
        }
      }
    );
  } else {
    output.innerText = 'Geolocation is not supported by your browser.';
  }
};
