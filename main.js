//=============================================================================
// main.js
//=============================================================================

PluginManager.setup($plugins);

FSInitStart = SceneManager.initialize;
SceneManager.initialize = function(){
    FSInitStart.call(this);
    Graphics._requestFullScreen();
};

window.onload = function() {
    SceneManager.run(Scene_Boot);
};