      var coordinates = [ coordinateslat , coordinateslon];
      var map = tt.map({
        container: "map",
        key: apiKey,
        center: coordinates,
        zoom: 10,
      });
      var marker = new tt.Marker({color: "red"}).setLngLat(coordinates).addTo(map);

      var popupOffsets = {
        top: [0, 0],
        bottom: [0, -70],
        "bottom-right": [0, -70],
        "bottom-left": [0, -70],
        left: [25, -35],
        right: [-25, -35],
      };

      var popup = new tt.Popup({ offset: popupOffsets }).setHTML(
        `<h3>${listingTitle}</h3><p>${listingLocation}</p>`
      );
      marker.setPopup(popup).togglePopup();
