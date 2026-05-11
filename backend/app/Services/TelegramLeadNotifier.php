<?php

namespace App\Services;

use App\Models\Lead;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class TelegramLeadNotifier
{
    public function notify(Lead $lead): bool
    {
        $token = config('services.telegram.bot_token');
        $chatId = config('services.telegram.chat_id');

        if (! $token || ! $chatId) {
            return false;
        }

        $message = implode("\n", array_filter([
            'Yangi ariza',
            'Ism: '.$lead->name,
            'Telefon: '.$lead->phone,
            $lead->messenger ? 'Messenger: '.$lead->messenger : null,
            $lead->service_type ? 'Xizmat: '.$lead->service_type : null,
            $lead->location ? 'Manzil: '.$lead->location : null,
            $lead->message ? 'Xabar: '.$lead->message : null,
        ]));

        $response = Http::asForm()->post("https://api.telegram.org/bot{$token}/sendMessage", [
            'chat_id' => $chatId,
            'text' => $message,
        ]);

        if (! $response->successful()) {
            Log::warning('Telegram lead notification failed', [
                'lead_id' => $lead->id,
                'response' => $response->json(),
            ]);

            return false;
        }

        $lead->forceFill(['telegram_notified_at' => now()])->save();

        return true;
    }
}
