/*
	Sparrow Atlas deserializers typically only take into account rounded offsets.
	However, because the registration point contains floating-point numbers, this
	can lead to inaccurate offsets, especially for small symbols.
	If this occurs and you're sure your deserializer takes floating-point offsets
	into account, set this variable to true and restart Adobe Animate if it's running.
*/
var enableFloatingOffsets = false;


var lastSymbol;
var lastRegistrationPoint;
function getPluginInfo(lang)
{
	pluginInfo = new Object();
	pluginInfo.id = "Sparrow v2 (reg point)";
	pluginInfo.name = "Sparrow v2 (reg point)";
	pluginInfo.ext = "xml";
	pluginInfo.encoding = "utf8";
	pluginInfo.capabilities = new Object();
	pluginInfo.capabilities.canRotate = true;
	pluginInfo.capabilities.canTrim = true;
	pluginInfo.capabilities.canShapePad = true;
	pluginInfo.capabilities.canBorderPad = true;
	pluginInfo.capabilities.canStackDuplicateFrames = true;

	return pluginInfo;
}

function beginExport(meta)
{
	var s = '<?xml version="1.0" encoding="utf-8"?>\n';
	s += '<TextureAtlas imagePath="' + meta.image + '">\n';
	s += '\t<!-- Created with ' + meta.app + ' version ' + meta.version + ' -->\n';
	s += '\t<!-- http://www.adobe.com/products/animate.html -->\n';

	lastSymbol = lastRegistrationPoint = null;
	return s;
}

function frameExport(frame)
{
	var s = '\t<SubTexture name="' + frame.id + '" x="' + frame.frame.x + '" y="' + frame.frame.y + '" width="' + frame.frame.w + '" height="' + frame.frame.h;

	if (lastSymbol == null || lastSymbol != frame.symbol)
	{
		lastSymbol = frame.symbol;
		lastRegistrationPoint = frame.registrationPoint;
	}

	var srcofsx = lastRegistrationPoint.x - frame.offsetInSource.x;
	var srcofsy = lastRegistrationPoint.y - frame.offsetInSource.y;
	if (!enableFloatingOffsets)
	{
		srcofsx = Math.floor(srcofsx);
		srcofsy = Math.floor(srcofsy);
	}

	if (srcofsx != 0 || srcofsy != 0 || frame.frame.w != frame.sourceSize.w || frame.frame.h != frame.sourceSize.h)
	{
		s += '" frameX="' + srcofsx + '" frameY="' + srcofsy + '" frameWidth="' + frame.sourceSize.w + '" frameHeight="' + frame.sourceSize.h;
		if (frame.rotated)
			s += '" rotated="' + frame.rotated;
	}
	s += '"/>\n';

	return  s;
}

function endExport(meta)
{
	return '</TextureAtlas>\n';
}
