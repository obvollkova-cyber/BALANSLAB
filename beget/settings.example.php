<?php
return [
    'enabled'=>in_array(strtolower($_SERVER['HTTPS']??''),['on','1'],true),
    'host'=>'example.invalid',
    'from'=>'site@example.invalid',
    'inbox'=>'leads@example.invalid'
];

