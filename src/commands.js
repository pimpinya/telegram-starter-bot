// Перекусы
  bot.callbackQuery("snacks", async (ctx) => {
    await ctx.answerCallbackQuery();

    await ctx.reply(
      " ИДЕИ ПЕРЕКУСОВ\n\n" +
      "• Фрукты.\n" +
      "• Йогурт.\n" +
      "• Орехи.\n" +
      "• Сыр с хлебом.\n" +
      "• Бутерброд.\n\n" +
      "Перекус — это нормально."
    );
  });

  // График
  bot.callbackQuery("schedule", async (ctx) => {
    await ctx.answerCallbackQuery();

    await ctx.reply(
      " МОЙ ГРАФИК\n\n" +
      "Понедельник — активность.\n" +
      "Вторник — прогулка.\n" +
      "Среда — растяжка.\n" +
      "Четверг — отдых.\n" +
      "Пятница — активность.\n" +
      "Суббота — любимое занятие.\n" +
      "Воскресенье — отдых."
    );
  });

  // Прогресс
  bot.callbackQuery("progress", async (ctx) => {
    await ctx.answerCallbackQuery();

    await ctx.reply(
      " МОЙ ПРОГРЕСС\n\n" +
      "Пока статистика не подключена.\n\n" +
      "Позже добавим сохранение выполненных тренировок, " +
      "привычек и самочувствия."
    );
  });

  // Сканер продуктов
  bot.callbackQuery("scanner", async (ctx) => {
    await ctx.answerCallbackQuery();

    await ctx.reply(
      " СКАНЕР ПРОДУКТОВ\n\n" +
      "Сканирование фотографий этикеток " +
      "пока не подключено.\n\n" +
      "Следующим этапом добавим распознавание " +
      "состава продуктов."
    );
  });
}
