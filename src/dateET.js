exports.dateNowFormattedET = function(){
	const monthNamesET = ["jaanuar", "veebruar", "märts", "aprill", "mai", "juuni", "juuli", "august", "september", "oktoober", "november", "detsember"];
	const dayNamesET = ["pühapäev", "esmaspäev", "teisipäev", "kolmapäev", "neljapäev", "reede", "laupäev"];
	const now = new Date();
	return dayNamesET[now.getDay()] + ", " + now.getDate() + ". " + monthNamesET[now.getMonth()] + " " + now.getFullYear();
}

