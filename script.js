function handleIconClick(name) {
  if (name.toLowerCase().includes("kamera")) {
    const newWin = window.open("", "_blank", "width=800,height=600");
    newWin.document.write(`
      <html>
      <head>
        <title>CCTV View</title>
        <style>
          body {
            margin: 0;
            background-image: url('mainmenu-bg.jpg');
            background-size: cover;
            background-position: center;
            font-family: 'Poppins', sans-serif;
          }
          .overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(255,255,255,0.8);
            backdrop-filter: blur(5px);
            display: flex;
            align-items: center;
            justify-content: center;
            flex-direction: column;
          }
          .camera-icon {
            position: absolute;
            top: 20px;
            left: 20px;
            width: 100px;
          }
          .camera-img {
            width: 300px;
            margin-top: 50px;
          }
          .back-btn {
            position: absolute;
            bottom: 20px;
            right: 20px;
            padding: 10px 20px;
            font-size: 16px;
            background-color: #007bff;
            color: white;
            border: none;
            border-radius: 8px;
            cursor: pointer;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            transition: background-color 0.3s;
          }
          .back-btn:hover {
            background-color: #0056b3;
          }
        </style>
      </head>
      <body>
        <div class="overlay">
          <img src="cctv.png" class="camera-icon" alt="CCTV Icon" />
          <img src="view.png" class="camera-img" alt="Live View" />
          <button class="back-btn" onclick="window.close()">Back</button>
        </div>
      </body>
      </html>
    `);
  }
}
