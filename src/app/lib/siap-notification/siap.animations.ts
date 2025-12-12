import { trigger, state, style, transition, animate, keyframes, sequence, query } from '@angular/animations';
export const SiapAnimationFadeInOut = trigger(
    'fadeInOut', [
        state(
            'true', style({
                opacity: 1,
                // offset: 0,
                display: 'block'
            }),
        ),
        state(
            'false', style({
                opacity: 0,
                // offset: 1,
                display: 'none',
                height: '0px'
            }),
        ),
        transition('false <=> true', animate('300ms ease-in'/*, keyframes([
            style({opacity: 1, offset: 0}),
            style({opacity: 0, offset: 1.0})
        ])*/))
    ]
);

export const SiapAnimationNotification = trigger(
    'SiapAnimationNotification', [
        state(
            'true', style({
                opacity: 1,
                display: 'block',
                left: '1em'
            }),
        ),
        state(
            'false', style({
                opacity: 0,
                display: 'none',
                left: '-4em'
            }),
        ),
        transition('false <=> true', animate('300ms ease-in'/*, keyframes([
            style({opacity: 1, offset: 0}),
            style({opacity: 0, offset: 1.0})
        ])*/))
    ]
);

export const SiapAnimationNotificationCentro = trigger(
    'SiapAnimationNotification', [
        state(
            'true', style({
                opacity: 1,
                display: 'block',
                left: '40em',
                top:'30em'
            }),
        ),
        state(
            'false', style({
                opacity: 0,
                display: 'none',
                left: '-4em'
            }),
        ),
        transition('false <=> true', animate('300ms ease-in'/*, keyframes([
            style({opacity: 1, offset: 0}),
            style({opacity: 0, offset: 1.0})
        ])*/))
    ]
);

export const SiapAnimationPushAndRemove = trigger('SiapAnimationPushAndRemove', [
    state('in', style({ height: '*', 'padding-top': '*', 'padding-bottom': '*', 'margin-top': '*', 'margin-bottom': '*' })),
    transition('* => void', [
        // style({height: '*', opacity: '1', transform: 'translateX(0)', 'box-shadow': '0 1px 4px 0 rgba(0, 0, 0, 0.3)'}),
        style({height: '*', opacity: '1', transform: 'translateX(0)', 'box-shadow': 'none'}),
        sequence([
            animate('.25s ease', style({ height: '*', opacity: '.2', transform: 'translateX(20px)', 'box-shadow': 'none'})),
            animate('.1s ease', style({ height: '0', opacity: 0, transform: 'translateX(20px)', 'box-shadow': 'none'  }))
        ])
    ]),
    transition('void => false', [
        // no transition on first load
    ]),
    transition('void => *', [
        style({height: '0', opacity: '0', transform: 'translateX(20px)', 'box-shadow': 'none'}),
        sequence([
            animate('.1s ease', style({ height: '*', opacity: '.2', transform: 'translateX(20px)', 'box-shadow': 'none'})),
            // animate('.35s ease', style({ height: '*', opacity: 1, transform: 'translateX(0)', 'box-shadow': '0 1px 4px 0 rgba(0, 0, 0, 0.3)'}))
            animate('.35s ease', style({ height: '*', opacity: 1, transform: 'translateX(0)', 'box-shadow': 'none'}))
        ])
    ])
]);

export const SiapAnimationPushAndRemoveVertical = trigger('SiapAnimationPushAndRemoveVertical', [
    state('in', style({ height: '*', 'padding-top': '*', 'padding-bottom': '*', 'margin-top': '*', 'margin-bottom': '*' })),
    transition('* => void', [
        // style({height: '*', opacity: '1', transform: 'translateX(0)', 'box-shadow': '0 1px 4px 0 rgba(0, 0, 0, 0.3)'}),
        style({height: '*', opacity: '1', transform: 'translateY(0)', 'box-shadow': 'none'}),
        sequence([
            animate('.25s ease', style({ height: '*', opacity: '.2', transform: 'translateY(20px)', 'box-shadow': 'none'})),
            animate('.1s ease', style({ height: '0', opacity: 0, transform: 'translateY(20px)', 'box-shadow': 'none'  }))
        ])
    ]),
    transition('void => false', [
        // no transition on first load
    ]),
    transition('void => *', [
        style({height: '0', opacity: '0', transform: 'translateY(20px)', 'box-shadow': 'none'}),
        sequence([
            animate('.1s ease', style({ height: '*', opacity: '.2', transform: 'translateY(20px)', 'box-shadow': 'none'})),
            // animate('.35s ease', style({ height: '*', opacity: 1, transform: 'translateX(0)', 'box-shadow': '0 1px 4px 0 rgba(0, 0, 0, 0.3)'}))
            animate('.35s ease', style({ height: '*', opacity: 1, transform: 'translateY(0)', 'box-shadow': 'none'}))
        ])
    ])
]);

/**
 * Animación para los grid's que se encuentran dentro de un componente que elimina su contenido Ej: mat-tab-group
 */
export const SiapAnimationGridFadeIn = trigger('SiapAnimationGridFadeIn', [
    /*state('in', style({ height: '*', 'padding-top': '*', 'padding-bottom': '*', 'margin-top': '*', 'margin-bottom': '*' })),
    transition('* => void', [
        // style({ height: '*', 'padding-top': '*', 'padding-bottom': '*', 'margin-top': '*', 'margin-bottom': '*' }),
        // animate('0.5s ease', style({ height: '0', 'padding-top': '0', 'padding-bottom': '0', 'margin-top': '0', 'margin-bottom': '0' }))
        style({height: '*', opacity: '1', transform: 'translateX(0)', 'box-shadow': '0 1px 4px 0 rgba(0, 0, 0, 0.3)'}),
        sequence([
            animate('.25s ease', style({ height: '*', opacity: '.2', transform: 'translateX(20px)', 'box-shadow': 'none'})),
            animate('.1s ease', style({ height: '0', opacity: 0, transform: 'translateX(20px)', 'box-shadow': 'none'  }))
        ])
    ]),
    transition('void => false', [
        // no transition on first load
    ]),*/
    transition('void => *', [
        /*style({ height: '0', 'padding-top': '0', 'padding-bottom': '0', 'margin-top': '0', 'margin-bottom': '0' }),
        animate('0.5s ease', style({ height: '*', 'padding-top': '*', 'padding-bottom': '*', 'margin-top': '0.5em', 'margin-bottom': '0.5em', 'box-shadow': '0px 5px 5px 0px rgba(0, 0, 0, 0.3)' }))*/
        style({height: '0', opacity: '0', transform: 'translateX(20px)', 'box-shadow': 'none'}),
        sequence([
            animate('.1s ease-in', style({ height: '*', opacity: '.01', transform: 'translateX(5em) scale(2)', 'box-shadow': 'none', zIndex: '10', background: '#FFF'})),
            animate('.35s ease-in', style({ height: '*', opacity: 1, transform: 'translateX(0)', 'box-shadow': '0 1px 4px 0 rgba(0, 0, 0, 0.3)'}))
        ])
    ])
]);

/**
 * Animación para los grid's que no se encuentran dentro de un componente que elimina su contenido Ej: mat-tab-group
 */
export const SiapAnimationGridFadeInOut = trigger('SiapAnimationGridFadeInOut', [
    state('in', style({ height: '*', 'padding-top': '*', 'padding-bottom': '*', 'margin-top': '*', 'margin-bottom': '*' })),
    transition('* => void', [
        // style({ height: '*', 'padding-top': '*', 'padding-bottom': '*', 'margin-top': '*', 'margin-bottom': '*' }),
        // animate('0.5s ease', style({ height: '0', 'padding-top': '0', 'padding-bottom': '0', 'margin-top': '0', 'margin-bottom': '0' }))
        style({height: '*', opacity: '1', transform: 'translateX(0)', 'box-shadow': '0 1px 4px 0 rgba(0, 0, 0, 0.3)'}),
        sequence([
            animate('.25s ease', style({ height: '*', opacity: '.2', transform: 'translateX(20px)', 'box-shadow': 'none'})),
            animate('.1s ease', style({ height: '0', opacity: 0, transform: 'translateX(20px)', 'box-shadow': 'none'  }))
        ])
    ]),
    transition('void => false', [
        // no transition on first load
    ]),
    transition('void => *', [
        /*style({ height: '0', 'padding-top': '0', 'padding-bottom': '0', 'margin-top': '0', 'margin-bottom': '0' }),
        animate('0.5s ease', style({ height: '*', 'padding-top': '*', 'padding-bottom': '*', 'margin-top': '0.5em', 'margin-bottom': '0.5em', 'box-shadow': '0px 5px 5px 0px rgba(0, 0, 0, 0.3)' }))*/
        style({height: '0', opacity: '0', transform: 'translateX(20px)', 'box-shadow': 'none'}),
        sequence([
            animate('.1s ease', style({ height: '*', opacity: '.01', transform: 'translateX(5em) scale(2)', 'box-shadow': 'none', zIndex: '10', background: '#FFF'})),
            animate('.35s ease', style({ height: '*', opacity: 1, transform: 'translateX(0)', 'box-shadow': '0 1px 4px 0 rgba(0, 0, 0, 0.3)'}))
        ])
    ])
]);

export const SiapAnimationSlideRightToLeft = trigger('SiapAnimationSlideRightToLeft', [
    state(
        'true', style({transform: 'translate3d(0, 0, 0)'}),
    ),
    state(
        'false', style({transform: 'translate3d(100%, 0, 0)'}),
    ),
    transition('false <=> true', animate('400ms ease-in-out'))
]);

export const SiapAnimationSlideLeftToRight = trigger('SiapAnimationSlideLeftToRight', [
    state(
        'true', style({transform: 'translate3d(0, 0, 0)'}),
    ),
    state(
        'false', style({transform: 'translate3d(-100%, 0, 0)'}),
    ),
    transition('false <=> true', animate('400ms ease-in-out'))
]);

export const SiapAnimationSlideBottomToUp = trigger('SiapAnimationSlideBottomToUp', [
    state(
        'true', style({transform: 'translate3d(0, 0, 0)'}),
    ),
    state(
        'false', style({transform: 'translate3d(0, 100%, 0)'}),
    ),
    transition('false <=> true', animate('400ms ease-in-out'))
]);

export const SiapAnimationsRoutesFade = trigger('SiapAnimationsRoutesFade', [
    // El '* => *' hará que la animación cambie entre dos estados cualquiera
    transition('* => *', [
        // La función de consulta tiene tres parámetros.
        // Primero es el evento, por lo que esto se aplicará al ingresar o cuando el elemento se agregue al DOM.
        // Segundo es una lista de estilos o animaciones para aplicar.
        // Tercero, agregamos un objeto de configuración con el conjunto opcional a verdadero, esto es para indicar
        // a angular que la animación puede no aplicarse ya que puede o no estar en el DOM.
        query(
            ':enter', [
                style({opacity: 0}),
            ],
            {optional: true}
        ),
        query( // aquí aplicamos un estilo y usamos la función animar para aplicar el estilo durante 0.3 segundos
            ':leave', [
                style({opacity: 1}),
                animate('0.5s', style({opacity: 0}))
            ],
            {optional: true}
        ),
        query(
            ':enter', [
                style({opacity: 0}),
                animate('0.5s', style({opacity: 1}))
            ],
            {optional: true}
        )
    ])
]);

/**
 * Animación para el centro de notificaciones
 */
export const SiapAnimationNotificationInOut = trigger('SiapAnimationNotificationInOut', [
    transition('void => *', [
        style({opacity: 0, transform: 'translateY(30em)'}),
        sequence([
            animate('.1s ease-in', style({opacity: '.01', transform: 'translateY(30em)'})),
            animate('.3s ease-in', style({opacity: 1, transform: 'translateY(0)'})),
            animate('.15s ease-in', style({transform: 'scaleX(1.07) scaleY(0.80)'})),
            animate('.1s ease-in', style({transform: 'scaleX(0.75) scaleY(1.1)'})),
            animate('.15s ease-in', style({transform: 'scaleX(1.10) scaleY(0.80)'})),
            animate('.1s ease-in', style({transform: 'scaleX(1.05) scaleY(0.85)'})),
            animate('.15s ease-in', style({transform: 'scaleX(0.90) scaleY(1.05)'})),
            animate('.1s ease-in', style({transform: 'scaleX(1.05) scaleY(0.85)'})),
            animate('.1s ease-in', style({transform: 'scaleX(0.90) scaleY(1.05)'})),
            animate('.1s ease-in', style({transform: 'scaleX(1) scaleY(1)'})),
        ])
    ]),
    transition('* => void', [
        style({opacity: '1', transform: 'translateX(0)'}),
        sequence([
            animate('.15s ease', style({transform: 'skewY(-2deg)'})),
            animate('.25s ease', style({opacity: '.5', transform: 'translateX(20px)'})),
            animate('.1s ease', style({opacity: 0, transform: 'translateX(20px)'  }))
            // animate('.50s ease', style({opacity: 0, transform: 'translateX(100%) rotate(260deg) scale(0.2)'})),
        ])
    ]),
]);
