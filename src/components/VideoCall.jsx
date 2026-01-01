import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt';

const VideoCall = ({ room, user }) => {
  // --- Your ZegoCloud Credentials ---
  const appID = 1178899649; // Your AppID
  const serverSecret = "6eabe53dc933175359a7d7468edeab02"; // Your Server Secret
  // ---

  const roomID = room.id.toString(); // Use the room's ID for a unique video call session
  const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
    appID,
    serverSecret,
    roomID,
    Date.now().toString(),
    user?.name || "Guest" // Use the logged-in user's name or "Guest"
  );

  const zp = ZegoUIKitPrebuilt.create(kitToken);

  const containerStyle = {
    width: '100%',
    height: '100vh',
  };

  const startMeeting = (element) => {
    if (element) {
        zp.joinRoom({
        container: element,
        sharedLinks: [
          {
            name: 'Copy join link',
            url: `${window.location.protocol}//${window.location.host}${window.location.pathname}?roomID=${roomID}`,
          },
        ],
        scenario: {
          mode: ZegoUIKitPrebuilt.OneONoneCall, // Configure for one-on-one calls
        },
        showScreenSharingButton: false,
      });
    }
  };

  return <div ref={startMeeting} style={containerStyle} />;
};

export default VideoCall;