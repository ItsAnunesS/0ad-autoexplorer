/** Test-only native dictionary probe. Load in a disposable GUI page, never ship. */
function init()
{
	const expected = Engine.ReadJSONFile("gui/i18n-expected.json");
	const originalLocale = Engine.GetCurrentLocale();
	let checks = 0;
	for (const [locale, messages] of Object.entries(expected))
	{
		// Change only this process's configuration, never save it to disk.
		Engine.ConfigDB_CreateValue("user", "locale", locale);
		Engine.ReevaluateCurrentLocaleAndReload();
		g_TranslationsWithContext = {};
		for (const [source, target] of Object.entries(messages))
		{
			const actual = translateWithContext("Auto Explorer", source);
			if (actual !== target)
				throw new Error(JSON.stringify({ locale, source, target, actual }));
			++checks;
		}
		const missing = "Auto Explorer untranslated fallback probe";
		if (translateWithContext("Auto Explorer", missing) !== missing)
			throw new Error("Missing messages must fall back to English");
	}
	Engine.ConfigDB_CreateValue("user", "locale", originalLocale);
	Engine.ReevaluateCurrentLocaleAndReload();
	warn("AUTOEXPLORER_I18N_OK " + JSON.stringify({ "locales": Object.keys(expected).length, checks }));
	Engine.Exit();
}
