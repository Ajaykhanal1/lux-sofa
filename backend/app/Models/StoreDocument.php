<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class StoreDocument extends Model
{
    protected $fillable = ['key', 'data'];

    /** @return array<string, string> */
    protected function casts(): array
    {
        return [
            'data' => 'array',
        ];
    }
}
